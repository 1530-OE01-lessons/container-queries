/*
    This script lets us see what the width (in pixels) each card component is (in real time) without cracking open our browser developer tools.
*/

const cards = document.querySelectorAll('.card');

// This function will update anything with a class of .width-display so that we can see what the width of each .card component is.
const updateCardWidths = () => {
    cards.forEach(card => {
        // Getting the current width of the card.
        const cardWidth = card.offsetWidth;

        let widthDisplay = card.querySelector('.width-display');

        // Updating the .width-display text.
        widthDisplay.textContent = `${cardWidth}px`;
    });
};

// Here, we're calling the function for the first time.
updateCardWidths();

// And this will update the sizes in real time so that we can see what happens to the widths of each card when we resize the viewport.
window.addEventListener('resize', updateCardWidths);