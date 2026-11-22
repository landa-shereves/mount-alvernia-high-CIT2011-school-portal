/*
CIT2011 Web Programming – Group Project
  Mount Alvernia High School, 2 Queen's Drive, Montego Bay, St. James
  Group Members:
    Landa Shereves – 1808195 – Friday 7–9pm
    Talia [Surname] – [ID] – [Lab day/time]
    Myia [Surname] – [ID] – [Lab day/time]
    Micah [Surname] – [ID] – [Lab day/time]
    Cobran [Surname] – [ID] – [Lab day/time]
*/

/* Contact Form Validation
   CIT2011 - Mount Alvernia High School Portal
*/

// Select the contact form
const contactForm = document.getElementById("contact-form");

// Handle form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formMessage = document.getElementById("form-message");

    // Check HTML5 form validation
    if (contactForm.checkValidity()) {
        // Get trimmed values (removes spaces at the start and end)
        const fullName = document.getElementById("full-name").value.trim();
        const message = document.getElementById("message").value.trim();

        // Reject names or messages that are only spaces
        if (fullName.length < 2 || message.length < 10) {
            formMessage.textContent =
                "Please enter your name and a message (not just spaces).";
            formMessage.className = "error";
            return;
        }

    // Display confirmation message
    formMessage.textContent =
      "Thank you! Your enquiry has been recorded for this demonstration.";
    formMessage.className = "success";

    // Clear the form
    contactForm.reset();
  }
});
