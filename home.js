const entryGrid = document.querySelector("#entriesGrid");
const entries = JSON.parse(localStorage.getItem("entries")) || [];

const recentEntries = entries.slice(0, 5);


if (entries.length > 0) {
    entryGrid.textContent = "";

    const layouts = ["wide", "compact", "compact", "wide", "full"];
    recentEntries.forEach((entry, index) => {
        const entryCard = document.createElement("article");
        entryCard.classList.add("entry-card", layouts[index]);

        const dateParagraph = document.createElement("p");
        dateParagraph.classList.add("entry-date");
        dateParagraph.textContent = entry.date;

        const title = document.createElement("h2");
        title.classList.add("entry-title");
        title.textContent = entry.title;

        const entryArea = document.createElement("p");
        entryArea.classList.add("entry-body");
        entryArea.textContent = entry.body;

        const tags = document.createElement("ul");
        tags.classList.add("tags");
        const tagItem = document.createElement("li");
        tagItem.textContent = entry.tag;
        tags.append(tagItem);

        entryCard.append(dateParagraph, title, entryArea, tags);
        entryGrid.append(entryCard);
    });
}