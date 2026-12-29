<?php
const SERVICES = ['Full home interior','Modular kitchen','Living room','Bedroom','Office interior','Consultation'];
const STATUSES = ['New','Contacted','Closed'];

/** Returns [cleanData, errorsByField]. */
function validateEnquiry(array $in): array {
  $d = [];
  foreach (['name','phone','email','service','message'] as $k) {
    $d[$k] = is_string($in[$k] ?? null) ? trim($in[$k]) : '';
  }
  $d['phone'] = preg_replace('/[\s()\-]/', '', $d['phone']);
  $e = [];
  if (!preg_match("/^[\p{L}\p{M} .'\-]{2,80}$/u", $d['name'])) $e['name'] = 'Enter your name (2 to 80 letters).';
  if (!preg_match('/^\+?\d{10,15}$/D', $d['phone'])) $e['phone'] = 'Enter a phone number with 10 to 15 digits.';
  if (strlen($d['email']) > 120 || !filter_var($d['email'], FILTER_VALIDATE_EMAIL)) $e['email'] = 'Enter a valid email, like name@example.com.';
  if (!in_array($d['service'], SERVICES, true)) $e['service'] = 'Choose a service from the list.';
  $len = mb_strlen($d['message']);
  if (!mb_check_encoding($d['message'], 'UTF-8') || $len < 10 || $len > 1000) $e['message'] = 'Write 10 to 1000 characters.';
  return [$d, $e];
}
