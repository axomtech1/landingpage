<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

function respond(int $code): void {
    http_response_code($code);
    echo json_encode(['success' => $code === 200]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') respond(403);

$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) respond(413);
$data = json_decode($raw, true);
if (!is_array($data)) respond(400);

function field(array $data, string $key, int $limit = 100): string {
    $value = $data[$key] ?? null;
    if (!is_string($value) || trim($value) === '' || strpos($value, "\0") !== false ||
        ($key !== 'message' && preg_match('/[\r\n]/', $value)) ||
        preg_match_all('/./us', $value) > $limit) respond(422);
    return trim($value);
}

$name = field($data, 'fullName');
$organization = field($data, 'organizationName');
$email = field($data, 'email');
$phone = field($data, 'phone');
$message = field($data, 'message', 750);
$interest = field($data, 'primaryInterest');
$type = field($data, 'orgType');
$services = [
    'education-erp' => 'Education ERP & CRM',
    'web-development' => 'Web Platforms & Portals',
    'mobile-app' => 'Mobile App Engineering',
    'custom-software' => 'Custom Enterprise Software',
    'ui-ux' => 'UI/UX Design Systems',
    'digital-transformation' => 'Cloud & Digital Migration',
    'general-consulting' => 'Full Digital Ecosystem'
];
$types = ['school'=>'School (K-12)', 'college'=>'College', 'university'=>'University',
          'sme'=>'Business / SME', 'enterprise'=>'Enterprise', 'other'=>'Other'];
$digits = strlen(preg_replace('/\D/', '', $phone));
if (!isset($services[$interest], $types[$type]) || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !preg_match('/^\+?[0-9() .-]+$/', $phone) || $digits < 10 || $digits > 15) respond(422);

$demo = $interest === 'education-erp';
$modules = $data['selectedModules'] ?? [];
if (!is_array($modules) || count($modules) > 15 || (!$demo && $modules)) respond(422);
foreach ($modules as $module) {
    if (!is_string($module) || !preg_match('~^[\p{L}\p{N} &°/()-]{1,100}$~uD', $module)) respond(422);
}

// Limit bursts without storing the submitted contact details.
$key = hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$file = fopen(sys_get_temp_dir() . '/axom-' . $key, 'c+');
if (!$file || !flock($file, LOCK_EX)) respond(503);
$now = time();
$times = json_decode(stream_get_contents($file), true);
$times = array_filter(is_array($times) ? $times : [], function ($time) use ($now) {
    return $time > $now - 600;
});
if (count($times) >= 5) respond(429);
$times[] = $now;
rewind($file);
ftruncate($file, 0);
fwrite($file, json_encode(array_values($times)));
fclose($file);

$subject = ($demo ? 'Demo request - ' : 'Project inquiry - ') . $services[$interest];
$lines = [
    "Name: $name", "Organization: $organization", "Type: " . $types[$type],
    "Email: $email", "Phone: $phone", "Interest: " . $services[$interest]
];
if ($demo) $lines[] = 'Modules: ' . ($modules ? implode(', ', $modules) : 'General platform demo');
$lines[] = "\r\nProject brief:\r\n" . $message;
$headers = [
    'From' => 'AxomTech Website <contact@axomtech.co.in>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64'
];
$body = chunk_split(base64_encode(implode("\r\n", $lines)));
if (!function_exists('mail') || !mail('contact@axomtech.co.in', $subject, $body, $headers)) respond(502);
respond(200);
