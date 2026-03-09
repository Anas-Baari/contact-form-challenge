# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:
- Complete the form and see a success toast message upon successful submission.
- Receive form validation messages if required fields are missed or email is incorrect.
- Complete the form only using their keyboard.
- View the optimal layout for the interface depending on their device's screen size.
- See hover and focus states for all interactive elements.

### Links

- Solution URL: [https://github.com/Anas-Baari/contact-form-challenge](https://github.com/Anas-Baari/contact-form-challenge)
- Live Site URL: [https://Anas-Baari.github.io/contact-form-challenge/](https://Anas-Baari.github.io/contact-form-challenge/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (Variables)
- Flexbox for layout and centering
- Mobile-first workflow
- Vanilla JavaScript (DOM Manipulation)
- CSS Transitions & Transforms for smooth animations

### What I learned

During this project, I mastered the use of `setTimeout` for temporary UI feedback and learned how to combine `opacity`, `visibility`, and `transform` to create professional-grade animations.

I'm particularly proud of this JavaScript logic for the success state:

```js
if (formIsValid === true) {
    successMessage.classList.add("active");
    contactForm.reset();
    setTimeout(() => {
        successMessage.classList.remove("active");
    }, 3000); 
}
```


```css
.success-state {
    opacity: 0;
    visibility: hidden;
    transform: translate(-50%, -20px);
    transition: opacity 0.5s ease, visibility 0.5s ease, transform 0.5s ease;
}

.success-state.active {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
}
```

### Continued development

In future projects, I want to focus on:
- Advanced Form Accessibility (using ARIA roles).
- Learning how to manage complex state in larger JavaScript applications.
- Deepening my knowledge of responsive design patterns.

### AI Collaboration

I used Gemini to help debug my validation logic and refine the CSS transitions. This collaboration helped me understand how to combine multiple transform values into a single line to prevent CSS overriding.

### Author

- Frontend Mentor - [@Anas-Baari](https://www.frontendmentor.io/profile/Anas-Baari)
- GitHub - [Anas-Baari](https://github.com/Anas-Baari)