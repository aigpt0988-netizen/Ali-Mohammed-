function handleFormSubmit(event) {
    event.preventDefault(); // Prevent actual form submission

    // Get form elements
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const country = document.getElementById('country').value;
    const comments = document.getElementById('comments').value.trim();

    // Validation
    if (!fullName || !email || !country || !comments) {
        alert("Please fill in all fields before submitting.");
        return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Success
    alert("Form submitted successfully! Thank you for reaching out.");
    document.getElementById('contactForm').reset();
}
