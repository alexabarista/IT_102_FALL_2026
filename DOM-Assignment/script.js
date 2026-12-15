// Retrieve HTML elements and store references in variables
let firstNameInput = document.getElementById("firstNameInput");
let lastNameInput = document.getElementById("lastNameInput");
let languageInput = document.getElementById("languageInput");

let submitBtn = document.getElementById("submitBtn");

let firstNameOutput = document.getElementById("firstNameOutput");
let lastNameOutput = document.getElementById("lastNameOutput");
let languageOutput = document.getElementById("languageOutput");

// Add click event listener to the Submit button
submitBtn.addEventListener("click", function () {
  // Retrieve values from textboxes and display them in output elements
  firstNameOutput.textContent = firstNameInput.value;
  lastNameOutput.textContent = lastNameInput.value;
  languageOutput.textContent = languageInput.value;
});