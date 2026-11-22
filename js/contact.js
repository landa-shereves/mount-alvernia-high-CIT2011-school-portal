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
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  // Check HTML5 form validation
  if (contactForm.checkValidity()) {

    // Display confirmation message
    document.getElementById("form-message").textContent =
      "Thank you! Your enquiry has been recorded for this demonstration.";

    // Clear the form
    contactForm.reset();
  }
});
