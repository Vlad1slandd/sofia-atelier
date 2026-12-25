<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$name = trim((string)($_POST['name'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$comment = trim((string)($_POST['comment'] ?? ''));
$source = trim((string)($_POST['source'] ?? 'callback'));
$consent = !empty($_POST['consent']);

$digits = preg_replace('/\D+/', '', $phone) ?? '';
if ($name === '' || strlen($digits) < 10 || !$consent) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Проверьте имя, номер телефона и согласие на обработку данных.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$to = 'm.i.ko@bk.ru';
$subject = '=?UTF-8?B?' . base64_encode('Заявка с сайта «София» (' . $source . ')') . '?=';
$body = "Новая заявка с сайта фабрики мебели «София»\n"
    . "Источник: {$source}\n"
    . "Имя: {$name}\n"
    . "Телефон: {$phone}\n"
    . "Комментарий: " . ($comment !== '' ? $comment : '—') . "\n";

$headers = "From: no-reply@fabrika-sofia.ru\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n";

@mail($to, $subject, $body, $headers);
echo json_encode(['ok' => true, 'message' => "Заявка принята, {$name}. Дизайнер салона «София» перезвонит на {$phone}."], JSON_UNESCAPED_UNICODE);
