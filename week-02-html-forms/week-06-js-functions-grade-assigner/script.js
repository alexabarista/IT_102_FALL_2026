// Function that takes a numeric score and returns the corresponding letter grade
function assignedScore(score) {
  if (score >= 90) {
    return "You earned an A.";
  } else if (score >= 80) {
    return "You earned a B.";
  } else if (score >= 70) {
    return "You earned a C.";
  } else if (score >= 60) {
    return "You earned a D.";
  } else {
    return "You earned an F.";
  }
}

// Call the function and display the returned grade in a browser alert box
alert(assignedScore(92));
