<?php
require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/validate.php';
header('Content-Type: application/json; charset=utf-8');

function reply(int $code, array $body): void { http_response_code($code); echo json_encode($body, JSON_INVALID_UTF8_SUBSTITUTE); exit; }

try {
  $method = $_SERVER['REQUEST_METHOD'];
  $action = $_GET['action'] ?? '';

  if ($method === 'GET' && $action === 'list') {
    $sql = 'SELECT * FROM enquiries WHERE 1=1'; $args = [];
    $q = is_string($_GET['q'] ?? null) ? trim($_GET['q']) : '';
    if ($q !== '') {
      $digits = preg_replace('/[\s()\-]/', '', $q);
      $sql .= ' AND (name LIKE ? OR phone LIKE ?)';
      $args[] = '%' . addcslashes($q, '%_\\') . '%';
      $args[] = '%' . addcslashes($digits !== '' ? $digits : $q, '%_\\') . '%';
    }
    if (in_array($_GET['status'] ?? '', STATUSES, true)) { $sql .= ' AND status = ?'; $args[] = $_GET['status']; }
    $st = db()->prepare("$sql ORDER BY created_at DESC, id DESC");
    $st->execute($args);
    reply(200, ['items' => $st->fetchAll()]);
  }

  if ($method !== 'POST') reply(405, ['message' => 'Method not allowed.']);
  // JSON only, so another website cannot post here with a plain form.
  if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) reply(415, ['message' => 'Send JSON.']);
  $in = json_decode(file_get_contents('php://input'), true);
  if (!is_array($in)) reply(400, ['message' => 'The request could not be read.']);

  if ($action === 'create') {
    [$d, $errors] = validateEnquiry($in);
    if ($errors) reply(422, ['message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
    db()->prepare('INSERT INTO enquiries (name,phone,email,service,message) VALUES (?,?,?,?,?)')->execute(array_values($d));
    reply(201, ['message' => 'Thank you. We have your enquiry and will contact you soon.']);
  }

  $id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
  if (!$id) reply(422, ['message' => 'Invalid enquiry.']);
  $pdo = db();
  $find = $pdo->prepare('SELECT id FROM enquiries WHERE id = ?');
  $find->execute([$id]);
  if (!$find->fetch()) reply(404, ['message' => 'This enquiry no longer exists.']);

  if ($action === 'status') {
    if (!in_array($in['status'] ?? null, STATUSES, true)) reply(422, ['message' => 'Invalid status.']);
    $pdo->prepare('UPDATE enquiries SET status = ? WHERE id = ?')->execute([$in['status'], $id]);
    reply(200, ['message' => 'Status saved.']);
  }
  if ($action === 'delete') {
    $pdo->prepare('DELETE FROM enquiries WHERE id = ?')->execute([$id]);
    reply(200, ['message' => 'Enquiry deleted.']);
  }
  reply(404, ['message' => 'Unknown action.']);
} catch (Throwable $e) {
  error_log($e->getMessage());
  reply(500, ['message' => 'Something went wrong on the server. Please try again.']);
}
