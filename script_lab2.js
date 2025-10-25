document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("countriesInput");
    const button = document.getElementById("resultBtn");
    const list = document.getElementById("countriesList");

    button.addEventListener("click", () => {
        list.innerHTML = "";
        const text = input.value.trim();

        if (!text) return;

        const countries = text.split(",").map(c => c.trim()).filter(c => c !== "");

        for (const country of countries) {
            const li = document.createElement("li");
            li.textContent = country;
            list.appendChild(li);
        }

        input.value = "";
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const table = document.getElementById("dataTable");

    table.addEventListener("click", (event) => {
        const cell = event.target;

        if (cell.tagName !== "TD") return;

        const content = cell.textContent.trim();
        const num = Number(content);

        if (!isNaN(num)) {
            if (num < 0) {
                cell.style.backgroundColor = "coral";
            } else if (num > 0) {
                cell.style.backgroundColor = "green";
            } else {
                cell.style.backgroundColor = "white";
            }
        } else {
            cell.style.backgroundColor = "grey";
        }
    });
});
