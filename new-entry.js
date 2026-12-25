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
    if (title === "" || body === "") {
        return;
    }
    const date = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    const entry = { title, body, tag, date };

    const entries = JSON.parse(localStorage.getItem("entries")) || [];
    entries.unshift(entry);

    localStorage.setItem("entries", JSON.stringify(entries));

    entryForm.reset();
    window.location.href = "index.html";
});
