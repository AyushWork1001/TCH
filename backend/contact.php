<?php
// Make sure to include the PHPMailer library files
// If using Composer, you would include the autoloader.
// require 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Assuming you have downloaded the PHPMailer files and placed them in a 'PHPMailer' folder
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Get the form data from the POST request
$data = json_decode(file_get_contents("php://input"));

// Extract data from the JSON body
$name = isset($data->name) ? $data->name : '';
$email = isset($data->email) ? $data->email : '';
$phone = isset($data->phone) ? $data->phone : '';

// Create a new PHPMailer instance
$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com'; // Use Google's SMTP server
    $mail->SMTPAuth   = true;
    $mail->Username   = 'ayush.work1001@gmail.com'; // SMTP username
    $mail->Password   = 'lttcllcwyhlelgek';   // SMTP password
    $mail->SMTPSecure = 'tls'; // Use TLS encryption
    $mail->Port       = 587; // The port for TLS

    // Recipients
    $mail->setFrom('ayush.work1001@gmail.com', 'TCH Admin');
    $mail->addAddress('ayush.work1001@gmail.com'); // The recipient email

    // Content
    $mail->isHTML(true);

    if (!empty($email)) {
        $mail->Subject = "New Form Submission from " . $name;
        $mail->Body = "<h2>Full Contact Details</h2>"
                    . "<p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>"
                    . "<p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>"
                    . "<p><strong>Phone:</strong> " . htmlspecialchars($phone) . "</p>";
    } else {
        $mail->Subject = "New Form Submission from " . $name;
        $mail->Body = "<h2>Basic Contact Details</h2>"
                    . "<p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>"
                    . "<p><strong>Phone:</strong> " . htmlspecialchars($phone) . "</p>";
    }

    $mail->send();
    echo json_encode(["message" => "Email sent successfully!"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Failed to send email. Mailer Error: {$mail->ErrorInfo}"]);
}