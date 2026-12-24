const entryForm = document.querySelector("#entryForm");
const saveBtn = document.querySelector("#saveBtn");
const titleInput = document.querySelector("#entryTitle");
const bodyInput = document.querySelector("#entryBody");
const tagSelect = document.querySelector("#entryTag");


saveBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();
    const tag = tagSelect.value;

    console.log(title, body, tag);
});
