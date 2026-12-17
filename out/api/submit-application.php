<?php
/**
 * Optional Apache/PHP handler for Admission & Staff Job Application submissions.
 * Appends sanitized application records into a non-public log or data folder when deployed on PHP hosting.
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid payload']);
    exit;
}

$record = [
    'receivedAt' => gmdate('c'),
    'type' => preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($data['applicationType'] ?? 'general')),
    'referenceId' => preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($data['referenceId'] ?? '')),
    'payload' => $data,
];

$storageDir = dirname(__DIR__) . '/.submissions';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}

$htaccessPath = $storageDir . '/.htaccess';
if (!file_exists($htaccessPath)) {
    @file_put_contents($htaccessPath, "Require all denied\n");
}

$logFile = $storageDir . '/applications.jsonl';
$ok = @file_put_contents($logFile, json_encode($record, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

echo json_encode(['ok' => $ok !== false, 'savedOnServer' => $ok !== false]);
