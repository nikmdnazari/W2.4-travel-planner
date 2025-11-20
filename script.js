import { getInfo } from './country.js'; // Import the function from the module
console.log('✅ script.js loaded');

function showDestination() {
  const country = document.getElementById('countrySelect').value; // Reads the selected country from the dropdown
  console.log("Selected country:", country);
  const info = getInfo(country); // Gets the travel data
  console.log('ℹ️ Country info:', info.emoji, info.fun_fact);

  const result = document.getElementById('travelInfo'); // Updates the result container with emoji + fact
  result.innerHTML = `${info.emoji} ${info.fun_fact}`;
}

// Register the function to the window so it works on click
window.showDestination = showDestination;
