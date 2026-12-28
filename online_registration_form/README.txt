ONLINE REGISTRATION FORM
========================

Technologies:
- HTML5: registration form structure
- CSS3: responsive styling and layout
- JavaScript: client-side interaction
- jQuery: form submission using AJAX and displaying the response
- PHP: server-side validation and JSON response

HOW TO RUN (XAMPP)
1. Install and open XAMPP.
2. Start Apache from the XAMPP Control Panel.
3. Copy the entire "online_registration_form" folder into:
   C:\xampp\htdocs\
4. Open a browser and visit:
   http://localhost/online_registration_form/
5. Fill in the form and click "Submit application".
6. On successful validation, the submitted details appear in a formatted result section.

IMPORTANT:
- PHP must run through Apache. Do not open index.php directly as a file.
- Internet is required for the jQuery CDN and Google Fonts. The form itself runs locally.
- This is a demonstration project. It validates and displays submissions but does not store them in a database.
- For production use, add HTTPS, CSRF protection, rate limiting, stronger server-side validation, and secure database storage.
