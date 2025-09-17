<?php
// Only accept POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Get and sanitize form data
    $name  = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? htmlspecialchars(trim($_POST['email'])) : '';
    $phone = isset($_POST['phone']) ? htmlspecialchars(trim($_POST['phone'])) : '';

    // Validate required fields
    if (empty($name) || empty($phone)) {
        echo "Please fill in all required fields.";
        exit;
    }

    // Recipient email
    $to = "ayush.dahiwale95@gmail.com";

    // Subject
    $subject = "New Contact Form Submission";

    // Email body
    $body = "You have a new contact form submission:\n\n";
    $body .= "Name: $name\n";
    $body .= "Phone: $phone\n";

    if (!empty($email)) {
        $body .= "Email: $email\n";
    }

    // From header: use user email if provided, else fallback
    $from = !empty($email) ? $email : "no-reply@marketing.tch.digital";
    $headers = "From: $from\r\n";

    // Optional: set Reply-To only if user provided email
    if (!empty($email)) {
        $headers .= "Reply-To: $email\r\n";
    }

    // Send email
    if (mail($to, $subject, $body, $headers)) {
        echo "Thank you! Your message has been sent.";
    } else {
        echo "Sorry, something went wrong. Please try again later.";
    }

} else {
    echo "Invalid request.";
}
?>
