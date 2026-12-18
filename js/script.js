
// ===== CREATIVITY PAGE: BMI calculator (interactive feature) =====
const bmiBtn = document.getElementById("bmi-btn");

// ARRAY of BMI categories
const bmiLevels = [
    { max: 18.5, name: "Underweight" },
    { max: 25, name: "Normal weight" },
    { max: 30, name: "Overweight" },
    { max: 1000, name: "Obese" }
];

// FUNCTION: calculates BMI and shows the result
function calculateBMI() {
    const feet = Number(document.getElementById("feet").value);
    const inches = Number(document.getElementById("inches").value);
    const weight = Number(document.getElementById("weight").value);
    const result = document.getElementById("bmi-result");

    const totalInches = feet * 12 + inches;

    if (totalInches <= 0 || weight <= 0) {
        result.innerHTML = "Please enter your height and weight.";
        return;
    }

    const bmi = (703 * weight) / (totalInches * totalInches);
    let level = "";

    // LOOP: find the right BMI category
    for (let i = 0; i < bmiLevels.length; i++) {
        if (bmi < bmiLevels[i].max) {
            level = bmiLevels[i].name;
            break;
        }
    }

    result.innerHTML = "Your BMI is " + bmi.toFixed(1) + " (" + level + ").";
}

// EVENT LISTENER: runs when the button is clicked
if (bmiBtn) {
    bmiBtn.addEventListener("click", calculateBMI);
}

// ===== REGISTER PAGE: form validation =====
// shows a red message in the error spot under a field
function showError(fieldId, message)
{
    document.getElementById(fieldId + "-error").textContent = message;
}

// checks the phone number has exactly 10 digits
// takes the phone text and returns true or false
function isValidPhone(phone)
{
    const digits = phone.replace(/\D/g, "");   // keep only the numbers
    return digits.length === 10;
}
function doClear()
{
   
    document.getElementById("membership-form").reset();
}

// gives the monthly price for a membership type
function getPrice(type)
{
    let price;
    switch (type) {
        case "basic":
            price = 25;
            break;
        case "premium":
            price = 45;
            break;
        case "vip":
            price = 70;
            break;
        case "student":
            price = 20;
            break;
        case "family":
            price = 80;
            break;
        default:
            price = 0;
    }
    return price;
}

// runs when the user clicks Register
function doSubmit(event)
{
    event.preventDefault();   // stop the page from reloading

    const textOk = validateText();
    const detailsOk = validateDetails();
    const message = document.getElementById("form-message");

    if (textOk === false || detailsOk === false) {
        message.textContent = "";
        return;
    }

    const firstName = document.getElementById("first-name").value.trim();
    const membership = document.getElementById("membership").value;

    message.textContent = "Welcome to FitVerse, " + firstName + "! Your plan costs $" + getPrice(membership) + " a month.";
    alert("Thanks for registering with us, " + firstName + "!");
}

// connect the form and the Clear button (only on the Register page)
const form = document.getElementById("membership-form");
const clearBtn = document.getElementById("clear-btn");

if (form) {
    form.addEventListener("submit", doSubmit);
}
if (clearBtn) {
    clearBtn.addEventListener("click", doClear);
}

// checks Personal Info fields and shows a message under each wrong one
function validateText()
{
    let valid = true;

    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = document.getElementById("age").value;
    const password = document.getElementById("password").value;

    // first name
    if (firstName.length < 2) {
        showError("first-name", "Required field.");
        valid = false;
    } else {
        showError("first-name", "");
    }

    // last name
    if (lastName.length < 2) {
        showError("last-name", "Required field.");
        valid = false;
    } else {
        showError("last-name", "");
    }

    // email: must have @ and a dot after it
    if (email === "") {
        showError("email", "Please enter your email.");
        valid = false;
    } else if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@")) {
        showError("email", "Email must look like name@domain.com");
        valid = false;
    } else {
        showError("email", "");
    }

    // phone: uses the isValidPhone function
    if (phone == "") {
        showError("phone", "Please enter your phone number.");
        valid = false;
    } else if (isValidPhone(phone) === false) {
        showError("phone", "Phone must have 10 digits, like 555-123-4567");
        valid = false;
    } else {
        showError("phone", "");
    }

    // age: must be a number from 16 to 99
    if (age === "" || isNaN(age)) {
        showError("age", "Age must be a number.");
        valid = false;
    } else if (Number(age) < 16 || Number(age) > 99) {
        showError("age", "Age must be between 16 and 99.");
        valid = false;
    } else {
        showError("age", "");
    }

    // password: at least 6 characters
    if (password.length < 6) {
        showError("password", "Password must be at least 6 characters.");
        valid = false;
    } else {
        showError("password", "");
    }

    return valid;
}

// checks Membership Details fields and shows a message under each wrong one
function validateDetails()
{
    let valid = true;

    const membership = document.getElementById("membership").value;
    const goal = document.getElementById("goal").value.trim();
    const timeChosen = document.querySelector('input[name="time"]:checked');
    const terms = document.getElementById("terms").checked;

    // membership dropdown
    if (membership === "") {
        showError("membership", "Please choose a membership type.");
        valid = false;
    } else {
        showError("membership", "");
    }

    // fitness goal: at least 10 characters
    if (goal.length < 10) {
        showError("goal", "Please write your fitness goal (at least 10 characters).");
        valid = false;
    } else {
        showError("goal", "");
    }

    // preferred time: one radio button must be picked
    if (timeChosen === null) {
        showError("time", "Please choose a preferred time.");
        valid = false;
    } else {
        showError("time", "");
    }

    // terms checkbox
    if (terms === false) {
        showError("terms", "You must agree to the terms and conditions.");
        valid = false;
    } else {
        showError("terms", "");
    }

    return valid;
}
 // ===== CREATIVITY PAGE: Workout of the Day =====
const workouts = [
        "20 Squats, 10 Push-ups, 30 sec Plank",
        "15 Lunges, 20 Jumping Jacks, 10 Sit-ups",
        "10 Burpees, 20 High Knees, 30 sec Wall Sit",
        "15 Glute Bridges, 10 Push-ups, 20 Mountain Climbers",
        "1 mile Treadmill Walk, 15 Squats, 30 sec Plank"
    ];

    function showWorkout()
    {
        const randomIndex = Math.floor(Math.random() * workouts.length);
        document.getElementById("workout-result").innerHTML = "Today's workout: " + workouts[randomIndex];
    }

// connect the Workout button (only on the Creativity page)
const workoutBtn = document.getElementById("workout-btn");
if (workoutBtn) {
    workoutBtn.addEventListener("click", showWorkout);
    }