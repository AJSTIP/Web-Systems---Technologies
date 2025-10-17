const counterDisplay = document.getElementById('counter'); /* Assuming there's an element with id 'counter' to display the count, creating const counterDisplay */
const countUpBtn = document.getElementById('count-up'); /* Assuming there's a button with id 'count-up', then creating a JS reference called countUpBtn */
const resetBtn = document.getElementById('reset'); /* Assuming there's a button with id 'reset', then creating a JS reference called resetBtn */

let count = 1; /* Initialize count to 1 */

/* Function to update the display */
function  updateDisplay() {
    counterDisplay.textContent = count; /* Update the text content of the counterDisplay element to count */
}

/* Event listeners for buttons */
countUpBtn.addEventListener('click', function() { 
    count++; /* Increment count by 1 */
    updateDisplay(); /* Call updateDisplay to reflect the new count */
});

resetBtn.addEventListener('click', function() {
    count = 1; /* Reset count to 1 */
    updateDisplay(); /* Call updateDisplay to reflect the reset count */
});

/* Initial display update */
updateDisplay();