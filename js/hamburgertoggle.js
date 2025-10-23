import { hamburgerIcon } from "./hamburgericon.js";

// const hamburgerIcon = document.querySelector("#hamburgerIcon");
// This is no longer needed because it has been imported from the hambugericon.js file

function hamburgerToggle() {
  console.log("Button clicked?");

  const navList = document.querySelector("#navList");
  if (navList.classList.contains("navList")) {
    navList.classList.remove("navList");
    navList.classList.add("hamburgerMenu");
  } else {
    navList.classList.remove("hamburgerMenu");
    navList.classList.add("navList");
  }
}

hamburgerIcon.addEventListener("click", hamburgerToggle);

// Export reference - Use the same name as the function. Remember: exporting the function
export { hamburgerToggle };