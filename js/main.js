// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Menu of the Day";

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
function toggleNote(){
    note.classList.toggle("d-none");
    const isHidden = note.classList.contains("d-none");
    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
    noteBtn.setAttribute("aria-expanded", String(!isHidden));
}
noteBtn.addEventListener("click", toggleNote);


// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const html = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");
function toggleTheme(){
    const isDark = html.getAttribute("data-bs-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";
    html.setAttribute("data-bs-theme", newTheme);
    themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
}
themeBtn.addEventListener("click", toggleTheme);


// PART C: CARDS FROM THE ARRAY

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price){
    if (price === 0){
        return "Free";
    }else if (price < 5){
        return "Under $5";
    }else {
        return `$${price}`;
    }
}

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item){
    return
    <div class = "col-12 md:col-6 lg:col-4">
        <div class = "card h-100">
            <div class = "card-body">
                <h2>${item.title}</h2>
                <p>${item.category}</p>
                <p>${priceLabel(item.price)}</p>
                <button type = "button" class = "save-btn" data-id = "${item.id}" aria-pressed = "false">Save</button>
            </div>
        </div>
    </div>;
}


// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
function renderCards(){
    tourList.innerHTML = items.map(cardHTML).join("");
}

function updateSavedCount(){
    savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
}

function handleSaveClick(event){
    const button = event.target.closest(".save-btn");
    if (!button){
        return;
    }
    button.classList.toggle("is-saved");
    button.textContent = isSaved ? "Saved" : "Save";
    button.setAttribute("aria-pressed", String(isSaved));
    updateSavedCount();
}

tourList.addEventListener("click", handleSaveClick);

renderCards();