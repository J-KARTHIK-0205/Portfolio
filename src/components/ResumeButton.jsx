import { Download } from 'lucide-react';
import { notify } from './notify.js';
import { profile } from '../data/portfolio.js';

export default function ResumeButton({ label = 'Download Resume', className = 'btn btn-ghost', showIcon = true }) {
  const download = async () => {
    try {
      // Dev servers and hosts may answer a missing file with index.html,
      // so check the content type as well as the status.
      const res = await fetch(profile.resume, { method: 'HEAD', cache: 'no-store' });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.includes('pdf')) throw new Error('missing');
      const a = document.createElement('a');
      a.href = profile.resume;
      a.download = profile.resumeDownloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      notify("The resume isn't available yet. Please check back soon.");
    }
  };

  return (
    <button type="button" className={className} onClick={download}>
      {showIcon && <Download size={18} />} {label}
    </button>
  );
}