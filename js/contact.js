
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

/*
  Contact Form Validation
  Owner: Member 1 – UI/UX and Core Layout
  CIT2011 – Mount Alvernia High School Portal
*/

// Select the contact form
const contactForm = document.getElementById("contact-form");

// Handle form submission
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formMessage = document.getElementById("form-message");

    // Clear previous messages
    formMessage.textContent = "";
    formMessage.className = "";

    // Check HTML5 form validation
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // Get trimmed values (removes spaces at the start and end)
    const fullName = document.getElementById("full-name").value.trim();
    const message = document.getElementById("message").value.trim();

    // Reject names that are only spaces or outside the required length
    if (fullName.length < 2 || fullName.length > 50) {
      formMessage.textContent =
        "Please enter a valid name between 2 and 50 characters.";
      formMessage.className = "error";
      return;
    }

    // Reject messages that are only spaces or outside the required length
    if (message.length < 10 || message.length > 500) {
      formMessage.textContent =
        "Please enter a message between 10 and 500 characters.";
      formMessage.className = "error";
      return;
    }

    // Display confirmation message
    formMessage.textContent =
      "Thank you! Your enquiry has been recorded for this demonstration.";
    formMessage.className = "success";

    // Clear the form
    contactForm.reset();
  });
}
