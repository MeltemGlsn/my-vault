# My Vault

A multi-page digital diary built with HTML, CSS and vanilla JavaScript.
Entries are saved in the browser with localStorage, so they stay after the page is closed.

**Live demo:** [meltemglsn.github.io/my-vault] (https://meltemglsn.github.io/my-vault/)

![Home page](screenshots/home.png)

## Features

- Write a new entry with a title, a tag and a reflection
- Home page shows the 5 most recent entries in a grid
- Vault page shows every entry in full-width rows
- Entries are kept after a refresh and shared between pages
- Responsive layout for mobile and desktop


## Built with
- HTML5
- CSS3 (Flexbox, Grid)
- JavaScript (ES6+, DOM manipulation, Web Storage API)

## Getting started

1. Clone the repository
   ```bash
   git clone https://github.com/MeltemGlsn/my-vault.git
   ```
2. Open the folder in VS Code
3. Open `index.html` with the Live Server extension

## Project structure

```
my-vault/
│   home.js
│   index.html
│   new-entry.html
│   new-entry.js
│   README.md
│   style.css
│   vault.html
│   vault.js
│   
└───screenshots
        home.png
        
```

Each page has its own script, so code for one page never runs on another.

## How it works
**Saving an entry.** When the user clicks Save, the form values are put into an object
(`title`, `body`, `tag`, `date`). The existing entries are read from localStorage,
the new object is added, and the array is saved again.

**The 5 most recent entries.** I wanted the latest entry to always appear first.
Instead of `push()`, which adds to the end of the array, I used `unshift()` to add
each new entry to the **beginning**. This keeps the array ordered from newest to oldest,
so on the home page `entries.slice(0, 5)` simply takes the first 5 items.
The vault page uses the same array without `slice()`, so it shows every entry.

**Storing data.** localStorage can only store strings, so the array is converted with
`JSON.stringify()` before saving and back with `JSON.parse()` when reading.
All three pages use the same `"entries"` key, which is how data is shared between them.

**Safe rendering.** Cards are built with `document.createElement()` and `textContent`
instead of `innerHTML`, so anything a user types is shown as text and never runs as code.

Reference: [MDN – Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)



## What I learned
- How to keep data between pages with localStorage, and why it needs `JSON.stringify()` and `JSON.parse()`
- How the order of an array (`unshift` vs `push`) changes what `slice()` returns
- How to give each card a different layout class by using its index to pick from an array
- How to split JavaScript into one file per page to avoid errors on other pages

## Future improvements

- [ ] Delete and edit entries
- [ ] Search and filter by tag
- [ ] Open a single entry on its own page
## Author

**Meltem Gulsen**
- GitHub: [@your-username](https://github.com/MeltemGlsn)
- LinkedIn: [Meltem Gulsen](https://www.linkedin.com/in/your-profile)