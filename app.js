

function checkAgeAndRedirect() {
  const ageInput = document.getElementById('ageInput');
  const age = parseInt(ageInput.value); 

  if (isNaN(age) || age <= 0) {
    alert("Please enter a valid age.");
    return; 
  }

  if (age >= 1 && age <= 11) {
    window.location.href = "genalpha.html"; // Gen Alpha
  } 
  else if (age >= 12 && age <= 28) { 
    window.location.href = "genz.html"; // Gen Z
  } 
  else if (age >= 29 && age <= 44) {
    window.location.href = "millenials.html"; // Millennials
  } 
  else if (age >= 45 && 