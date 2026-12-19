export const codeIsSample = true;

export const codeFiles = [
  {
    name: 'login_screen.dart',
    lang: 'dart',
    repo: 0,
    code: `Future<void> _signIn() async {
  if (!_formKey.currentState!.validate()) return;
  setState(() => _loading = true);

  try {
    final auth = FirebaseAuth.instance;
    await auth.signInWithEmailAndPassword(
      email: _email.text.trim(),
      password: _password.text,
    );
    Navigator.pushReplacementNamed(context, '/home');
  } on FirebaseAuthException catch (e) {
    _showError(e.message ?? 'Sign in failed');
  } finally {
    setState(() => _loading = false);
  }
}`,
  },
  {
    name: 'customers.php',
    lang: 'php',
    repo: 1,
    code: `<?php
// Returns one customer, or the full list
header('Content-Type: application/json');
require 'db.php';

$id = $_GET['id'] ?? null;

if ($id) {
    $stmt = $pdo->prepare('SELECT * FROM customers WHERE id = ?');
    $stmt->execute([$id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    echo json_encode($row ?: ['error' => 'Not found']);
    exit;
}

$sql = 'SELECT id, name, status FROM customers';
$rows = $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($rows);`,
  },
  {
    name: 'schema.sql',
    lang: 'sql',
    repo: 1,
    code: `CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20),
  status ENUM('lead', 'active', 'inactive') DEFAULT 'lead',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Every task belongs to one customer
CREATE TABLE tasks (
id INT AUTO_INCREMENT PRIMARY KEY,
customer_id INT NOT NULL,
title VARCHAR(160) NOT NULL,
due_date DATE,
done TINYINT(1) DEFAULT 0,
FOREIGN KEY (customer_id) REFERENCES customers(id)
);`,
},
];