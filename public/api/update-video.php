<?php
/**
 * Self-service campus video config updater for Apache/PHP shared hosting.
 * Allows authorized school administrators to update video-config.json directly
 * without rebuilding or editing website source code.
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$rawInput = file_get_contents('php://input');
$payload = json_decode($rawInput, true);

if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$expectedPin = getenv('FFS_ADMIN_PIN') ?: 'FFS2026';
$providedPin = isset($payload['passcode']) ? trim((string)$payload['passcode']) : '';

if (!hash_equals($expectedPin, $providedPin)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Invalid admin passcode']);
    exit;
}

$config = isset($payload['config']) && is_array($payload['config']) ? $payload['config'] : null;
if (!$config || empty($config['videoUrl'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Video URL is required']);
    exit;
}

$cleanConfig = [
    'badge' => mb_substr(strip_tags((string)($config['badge'] ?? 'Campus Video Spotlight')), 0, 80),
    'title' => mb_substr(strip_tags((string)($config['title'] ?? 'Inspiring Excellence & Social Responsibility')), 0, 140),
    'subtitle' => mb_substr(strip_tags((string)($config['subtitle'] ?? '')), 0, 400),
    'videoUrl' => filter_var(trim((string)$config['videoUrl']), FILTER_SANITIZE_URL),
    'posterUrl' => !empty($config['posterUrl']) ? filter_var(trim((string)$config['posterUrl']), FILTER_SANITIZE_URL) : '',
    'ctaLabel' => mb_substr(strip_tags((string)($config['ctaLabel'] ?? 'Open Full Video Page')), 0, 60),
    'updatedAt' => gmdate('c'),
];

$targetFile = dirname(__DIR__) . '/video-config.json';
$written = @file_put_contents($targetFile, json_encode($cleanConfig, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

if ($written === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Unable to write video-config.json on server']);
    exit;
}

echo json_encode(['ok' => true, 'persistedToServer' => true, 'config' => $cleanConfig]);
