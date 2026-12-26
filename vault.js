const entrySection = document.querySelector("#vaultList");
const entries = JSON.parse(localStorage.getItem("entries")) || [];


if (entries.length > 0) {
    entrySection.textContent = "";
    entries.forEach((entry) => {
        const entryCard = document.createElement("article");
        entryCard.classList.add("vault-row");

        const topRow = document.createElement("div");
        topRow.classList.add("row-top");

        const entryDate = document.createElement("p");
        entryDate.classList.add("entry-date");
        entryDate.textContent = entry.date;

        const tags = document.createElement("ul");
        tags.classList.add("tags");

        const tagItem = document.createElement("li");
        tagItem.textContent = entry.tag;
        tags.append(tagItem);

        const btn = document.createElement("button");
        btn.classList.add("row-menu");
        btn.type = "button";
        btn.setAttribute("aria-label", "More options");

        const more = document.createElement("i");
        more.classList.add("fa-solid", "fa-ellipsis");
        btn.append(more);

        topRow.append(entryDate, tags, btn);

        const title = document.createElement("h2");
        title.classList.add("entry-title");
        title.textContent = entry.title;

        const entryArea = document.createElement("p");
        entryArea.classList.add("entry-body");
        entryArea.textContent = entry.body;


        entryCard.append(topRow, title, entryArea);
        entrySection.append(entryCard);
    });
}