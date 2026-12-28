<?php
header('Content-Type: application/json; charset=utf-8');

function respond($success, $message, $data = [], $status = 200) {
    http_response_code($status);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.', [], 405);
}

$fields = [
    'full_name', 'dob', 'email', 'phone', 'gender', 'course',
    'address', 'qualification', 'year', 'comments'
];

$data = [];
foreach ($fields as $field) {
    $data[$field] = trim($_POST[$field] ?? '');
}

$required = [
    'full_name', 'dob', 'email', 'phone', 'gender',
    'course', 'address', 'qualification', 'year'
];

foreach ($required as $field) {
    if ($data[$field] === '') {
        respond(false, 'Please fill in all required fields.', [], 422);
    }
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please enter a valid email address.', [], 422);
}

if (!preg_match('/^[0-9]{10}$/', $data['phone'])) {
    respond(false, 'Phone number must contain exactly 10 digits.', [], 422);
}

$dob = DateTime::createFromFormat('Y-m-d', $data['dob']);
if (!$dob || $dob->format('Y-m-d') !== $data['dob'] || $dob > new DateTime('today')) {
    respond(false, 'Please enter a valid date of birth.', [], 422);
}

if (!ctype_digit($data['year']) || (int)$data['year'] < 1950 || (int)$data['year'] > 2099) {
    respond(false, 'Please enter a valid year of passing.', [], 422);
}

if (($_POST['agree'] ?? '') !== 'yes') {
    respond(false, 'Please confirm that the information is accurate.', [], 422);
}

// The submitted values are returned as JSON and safely inserted into the page by jQuery .text().
respond(true, 'Application submitted successfully.', $data);
?>
