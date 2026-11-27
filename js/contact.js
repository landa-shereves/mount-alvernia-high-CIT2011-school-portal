

/*
 * UNIVERSITY OF TECHNOLOGY, JAMAICA
 * School of Computing and IT (SCIT)
 *
 * Module Code: CIT2011
 * Module Name: Web Programming
 * Assignment: Group Assignment – School Portal Web Application
 * Project: Mount Alvernia High School Portal
 * School Address: 2 Queen's Drive, Montego Bay, St. James, Jamaica
 *
 * Tutor: Ms Sirisha Badhika
 * Submission Date: November 27, 2026
 *
 * GROUP MEMBERS:
 * Member 1: Landa Shereves  | 1808195 | Friday, 7–9 PM
 * Member 2: Neve Griffiths  | 2202933 | Friday, 7–9 PM
 * Member 3: Tavia Gabbidon  | 2502690 | Friday, 7–9 PM
 * Member 4: Micah Hall      | 2101829 | Friday, 7–9 PM
 * Member 5: Khalil Cobran   | 2305017 | Friday, 7–9 PM
 *
 * File: contact.js
 * Owner: Member 1 – UI/UX and Core Layout
 * Purpose: Validate contact form inputs, display error
 *          messages and provide submission confirmation.
 *
 * Technologies: HTML5, CSS3, JavaScript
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
