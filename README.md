# Frontend Mentor - Product list with cart solution

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./assets/images/screenshot.jpg)

### Links

- Solution URL: [Cole aqui o link do seu Repositório no GitHub]
- Live Site URL: [Cole aqui o link do seu site no Vercel ou GitHub Pages]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- **Vanilla JavaScript** (No frameworks/libraries)
- ES6 Modules (import/export)

### What I learned

This project was a major milestone in my journey with **Vanilla JavaScript**. Instead of relying on frameworks, I focused on understanding the core logic of DOM manipulation and State Management.

The biggest challenge was handling events for elements that are created dynamically (like the "Remove Item" button inside the cart). To solve this, I learned about **Event Delegation** (or as I like to call it, "The Great Ear"). Instead of attaching listeners to every new button, I attached a single listener to the parent container.

I also structured my code using a modular approach to separate Logic from UI:

- `main.js`: Handles the data, events, and business logic.
- `ui.js`: Handles the DOM updates and HTML rendering.

Here is a snippet of the Event Delegation logic I'm proud of:

```js
// The "Great Ear" strategy for dynamic elements
cartContainer.addEventListener('click', evento => {
  // Using .closest() to detect clicks on the button or its inner icon
  const botaoRemover = evento.target.closest('.remove-item');

  if (botaoRemover) {
    const nome = botaoRemover.dataset.name;
    removerItemPeloX(nome);
  }
});
```

### Continued development

Moving forward, I want to continue refining my skills in:

- **JavaScript Logic:** Solving more algorithmic challenges to feel more comfortable with arrays and loops.
- **Accessibility:** Ensuring that dynamic modals and buttons are fully accessible to screen readers.
- **Code Architecture:** Exploring more advanced design patterns before moving to frameworks like React.

### Useful resources

- [MDN Web Docs - Event Delegation](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events#event_bubbling_and_capture) - This helped me understand why my click events weren't working on new elements.
- [JavaScript Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) - Essential for understanding `splice`, `find`, and `forEach`.

## Author

- Frontend Mentor - [@SeuUsuario](https://www.frontendmentor.io/profile/JoseWilliamRF)
