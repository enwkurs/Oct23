# In HTML

Choose where to place elements.

In the example here, the button will go in the header under the logo.

```html
<header class="header">

    <div class="iconcontainer">
        <img class="icon" src="icons/code.png" alt="Ikon av HTML klammetegn" />
        <img id="themeButton" class="icon" src="/icons/sun.png" alt="Icon of sun to switch between light and dark mode." />
    </div>
```

- Plan class names and ids ahead of time
- themeButton because the image will change based on the theme, not named after the icon it starts as
- class=icon to control more than one icon via CSS

function themeToggle() {
    console.log(`Change theme? Theme toggle clicked!`);

    const body = document.querySelector("body");
    console.log(body, `--- class added to body`);

    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
    };
}

export { themeToggle };