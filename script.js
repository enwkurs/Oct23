// Method 1: Export function with variable and event listener in one file
// Often used with "anonym" functions

import { hamburgerToggle } from "./js/hamburgertoggle.js";
console.log(hamburgerToggle);

// Method 2: Have variable and event listener here and export only the function

import { themeToggle } from "./js/themeToggle.js";

const themeButton = document.querySelector("#themeButton");
console.log(`[[FOUND]] ${themeButton} ---------------`);
themeButton.addEventListener("click", themeToggle); // Import before use here