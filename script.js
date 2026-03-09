// selecting elements
// For the Form and Success Message:
const contactForm = document.querySelector(".contact-form");
const successMessage = document.querySelector(".success-state");

// For the Input Fields:
const firstName = document.querySelector("#first-name");
const lastName = document.querySelector("#last-name");
const email = document.querySelector("#email");
const queryType = document.querySelectorAll("input[name='radio-btns']");
const messageTextArea = document.querySelector("#message");
const consent = document.querySelector("#checkbox");

// For the Error Spans:
const firstNameError = document.querySelector("#first-name-error");
const lastNameError = document.querySelector("#last-name-error");
const emailError = document.querySelector("#email-error");
const queryError = document.querySelector("#query-error");
const messageTextAreaError = document.querySelector("#message-error");
const consentError = document.querySelector("#consent-error");

// form event
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let formIsValid = true;
    // Validating the fast Name
    if (firstName.value.trim() === "") {
        firstNameError.style.display = "block";
        formIsValid = false;
    }
    else {
        firstNameError.style.display = "none";
    }

    // Validating the Last Name
    if (lastName.value.trim() === "") {
        lastNameError.style.display = "block";
        formIsValid = false;
    }
    else {
        lastNameError.style.display = "none";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Validating the email
    if (!emailPattern.test(email.value.trim())) {
        emailError.style.display = "block";
        formIsValid = false;
    }
    else {
        emailError.style.display = "none";
    }

    // Validating the Message (Textarea)
    if (messageTextArea.value.trim() === "") {
        messageTextAreaError.style.display = "block";
        formIsValid = false;
    }
    else {
        messageTextAreaError.style.display = "none";
    }

    // Validating the Radio Buttons
    let querySelected = false;
    queryType.forEach((radio) => {
        if (radio.checked) {
            querySelected = true;
        }
    })
    if (querySelected === false) {
        queryError.style.display = "block";
        formIsValid = false;
    }
    else {
        queryError.style.display = "none";
    }

    // Validating the Consent Checkbox
    if (!consent.checked) {
        consentError.style.display = "block";
        formIsValid = false;
    }
    else {
        consentError.style.display = "none";
    }

    // The Success State
    if (formIsValid === true) {
        successMessage.classList.add("active");
        contactForm.reset();
        setTimeout(() => {
            successMessage.classList.remove("active");
        }, 3000); // 3000 milliseconds = 3 seconds
        
    }
})