/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

let dailyRate = 35;
let dayCounter = 0;

const dayButtons = document.querySelectorAll("#monday, #tuesday, #wednesday, #thursday, #friday");
const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");
const clearButton = document.getElementById("clear-button");
const calculatedCost = document.getElementById("calculated-cost");


/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function handleDayClick(event) {
    const day = event.currentTarget;
    if (!day.classList.contains("clicked")) {
        day.classList.add("clicked");
        dayCounter += 1;
        calculateCost();
    }
}

dayButtons.forEach((button) => {
    button.addEventListener("click", handleDayClick);
});


/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

function clearDays() {
    dayButtons.forEach((button) => {
        button.classList.remove("clicked");
    });
    dayCounter = 0;
    calculateCost();
}

if (clearButton) {
    clearButton.addEventListener("click", clearDays);
}


/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

function setHalfDay() {
    dailyRate = 20;
    if (halfButton) {
        halfButton.classList.add("clicked");
    }
    if (fullButton) {
        fullButton.classList.remove("clicked");
    }
    calculateCost();
}

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

function setFullDay() {
    dailyRate = 35;
    if (fullButton) {
        fullButton.classList.add("clicked");
    }
    if (halfButton) {
        halfButton.classList.remove("clicked");
    }
    calculateCost();
}

if (halfButton) {
    halfButton.addEventListener("click", setHalfDay);
}

if (fullButton) {
    fullButton.addEventListener("click", setFullDay);
}


/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculateCost() {
    if (calculatedCost) {
        calculatedCost.innerHTML = dayCounter * dailyRate;
    }
}