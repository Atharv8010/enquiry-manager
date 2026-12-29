<?php
$env = [];
$file = __DIR__ . '/.env';
if (is_file($file)) {
  foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
    if ($line[0] === '#' || !str_contains($line, '=')) continue;
    [$k, $v] = explode('=', $line, 2);
    $env[trim($k)] = trim($v);
  }
}
$get = fn($k, $default) => $env[$k] ?? getenv($k) ?: $default;

return [
  'host' => $get('DB_HOST', '127.0.0.1'),
  'port' => $get('DB_PORT', '3306'),
  'name' => $get('DB_NAME', 'enquiry_db'),
  'user' => $get('DB_USER', 'root'),
  'pass' => $get('DB_PASS', ''),
];