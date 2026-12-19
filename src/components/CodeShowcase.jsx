import { useEffect, useRef, useState } from 'react';
import { Copy, Github, MousePointer2, X } from 'lucide-react';
import ExternalLink from './ExternalLink.jsx';
import { notify } from './notify.js';

const words = (s) => new Set(s.split(' '));
const KEYWORDS = {
  dart: words('abstract as async await break case catch class const continue default else enum extends final finally for if in is late new null on required return static super switch this throw true false try var void while with'),
  php: words('abstract array as break case catch class const continue default die echo else elseif empty exit extends false finally for foreach function if isset new null private protected public require require_once return static switch this throw true try use while'),
  sql: words('ADD ALTER AND AS ASC AUTO_INCREMENT BY CREATE DEFAULT DELETE DESC DISTINCT DROP ENUM FOREIGN FROM GROUP INSERT INTO JOIN KEY LEFT NOT NULL ON OR ORDER PRIMARY REFERENCES SELECT SET TABLE UPDATE VALUES WHERE'),
};
const SQL_TYPES = words('INT VARCHAR TIMESTAMP DATE TINYINT TEXT CURRENT_TIMESTAMP');
const COMMENT = { dart: '\\/\\/.*', php: '\\/\\/.*|#.*', sql: '--.*' };

const patterns = Object.fromEntries(
  Object.keys(COMMENT).map((lang) => [
    lang,
    new RegExp(
      `(?<com>${COMMENT[lang]})|(?<str>"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(?<tag><\\?php)|(?<vr>\\$[A-Za-z_]\\w*)|(?<num>\\b\\d+(?:\\.\\d+)?\\b)|(?<word>[A-Za-z_]\\w*)`,
      'g',
    ),
  ]),
);

function tokenize(line, lang) {
  const re = patterns[lang] || patterns.dart;
  const kw = KEYWORDS[lang] || KEYWORDS.dart;
  re.lastIndex = 0;
  const out = [];
  let last = 0;
  let m;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ v: line.slice(last, m.index) });
    const g = m.groups;
    let c;
    if (g.com) c = 'com';
    else if (g.str) c = 'str';
    else if (g.tag) c = 'kw';
    else if (g.vr) c = 'var';
    else if (g.num) c = 'num';
    else {
      const w = m[0];
      const key = lang === 'sql' ? w.toUpperCase() : w;
      if (kw.has(key)) c = 'kw';
      else if (lang === 'sql' && SQL_TYPES.has(key)) c = 'type';
      else if (line[re.lastIndex] === '(') c = 'fn';
      else if (/^[A-Z]/.test(w)) c = 'type';
    }
    out.push({ v: m[0], c });
    last = re.lastIndex;
  }
  if (last < line.length) out.push({ v: line.slice(last) });
  return out;
}

function CodeLines({ code, lang, caret = false }) {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <pre className="cl-pre">
      <code>
        {lines.map((line, i) => (
          <span className="cl" style={{ '--i': i }} key={i}>
            <span className="cl-n">{i + 1}</span>
            <span className="cl-t">
              {tokenize(line, lang).map((t, j) => (
                <span key={j} className={t.c ? `tok-${t.c}` : undefined}>{t.v}</span>
              ))}
              {caret && i === lines.length - 1 && <span className="cl-caret" />}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}

export function CodeWindow({ files, isSample, onOpen }) {
  const [live, setLive] = useState(false);
  const file = files[0];

  return (
    <div
      className={`codewin${live ? ' is-live' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Open the code viewer"
      data-cursor="Open code"
      onMouseEnter={() => setLive(true)}
      onMouseLeave={() => setLive(false)}
      onFocus={() => setLive(true)}
      onBlur={() => setLive(false)}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <div className="codewin-bar" aria-hidden="true">
        {files.map((f, i) => (
          <span key={f.name} className={`codewin-tab${i === 0 ? ' active' : ''}`}>{f.name}</span>
        ))}
      </div>
      <div className="codewin-body">
        <CodeLines code={file.code} lang={file.lang} caret={live} />
      </div>
      <p className="codewin-hint" aria-hidden="true">
        <MousePointer2 size={15} /> Hover to read, click to open
      </p>
      <div className="codewin-status" aria-hidden="true">
        <span>{file.lang.toUpperCase()}</span>
        {isSample ? <span className="sample-badge">Sample snippet</span> : <span>UTF-8</span>}
      </div>
    </div>
  );
}

export function CodeViewer({ files, repos, isSample, open, onClose }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      setActive(0);
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const file = files[active];
  const repo = repos[file.repo] || repos[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(file.code);
      notify(`${file.name} copied`);
    } catch {
      notify("Couldn't copy. Select the code and press Ctrl+C.");
    }
  };

  return (
    <dialog
      ref={ref}
      className="viewer"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="Project code"
    >
      <div className="viewer-bar">
        <div className="viewer-tabs" role="tablist">
          {files.map((f, i) => (
            <button
              key={f.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`viewer-tab${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button type="button" className="viewer-close" onClick={onClose} aria-label="Close code viewer">
          <X size={18} />
        </button>
      </div>

      <div className="viewer-body" key={file.name}>
        <CodeLines code={file.code} lang={file.lang} />
      </div>

      <div className="viewer-foot">
        {isSample && <span className="sample-badge">Sample snippet</span>}
        <span className="viewer-lang">{file.lang.toUpperCase()}</span>
        <button type="button" className="viewer-btn" onClick={copy}>
          <Copy size={16} /> Copy code
        </button>
        {repo && (
          <ExternalLink href={repo.url} label={`${repo.label} on GitHub`} className="viewer-btn">
            <Github size={16} /> {repo.label}
          </ExternalLink>
        )}
      </div>
    </dialog>
  );
}