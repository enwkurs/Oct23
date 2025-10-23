# Modules

- Use modules to hold individual scripts
- Helps organization
- Some frameworks assume 1 file = 1 function
- Using modules means scripts that aren't necessary for a page don't need to run

# How To Example
## Method 1: Export function with variable and event listener in one file

In modular file - Function Code

```javascript
const hamburgerIcon = document.querySelector("#hamburgerIcon");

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
```

In this file add

```javascript
export { hamburgerToggle };
``` 
This creates a reference name for exporting this script to another file.

```javascript
export { hamburgerToggle, functionTwo, functionThree };
``` 
Export multiple functions.

In a new javascript file start with

```javascript
import { hamburgerToggle } from "./js/hamburgertoggle.js";
```
This will import the function from the other file.

## Method 2: Have variable and event listener here and export only the function




- `./` Navigates between file structure.
Every `.` is one step back in the file structure. `../` 2 steps. `...` 3 steps. Etc.
- Using `./` on the main directory brings up the whole directory structure
- **Stackblitz Issue:** Remember to add `.js` to file name in stackblitz.