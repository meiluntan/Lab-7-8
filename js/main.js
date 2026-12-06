// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// Sets the page heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Menu of the Day";

// Shows or hides the welcome note and updates the button text and aria-expanded
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
function toggleNote(){
    note.classList.toggle("d-none");
    const isHidden = note.classList.contains("d-none");
    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
    noteBtn.setAttribute("aria-expanded", String(!isHidden));
}
noteBtn.addEventListener("click", toggleNote);


// Switches between light and dark mode
// Updates the button text and aria-pressed 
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


// Turns a price into Free, Under 5, or a dollar amoun t
function priceLabel(price){
    if (price === 0){
        return "Free";
    }else if (price < 5){
        return "Under $5";
    }else {
        return `$${price}`;
    }
}

// Builds the html for one menu card with a save button
function cardHTML(item){
    return`
    <div class = "col-12 md:col-6 lg:col-4">
        <div class = "card h-100">
            <div class = "card-body">
                <h2>${item.title}</h2>
                <p>${item.category}</p>
                <p>${priceLabel(item.price)}</p>
                <button type = "button" class = "save-btn" data-id = "${item.id}" aria-pressed = "false">Save</button>
            </div>
        </div>
    </div>`;
}


// Builds the html for one menu card with a save button
// Draws all the cards on the page using map and join
// Counts how many items are saved and shows the numbner
// Handles save button clicks: toggles saved, the button text and aria-pressed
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
    const isSaved = button.classList.contains("is-saved");
    button.textContent = isSaved ? "Saved" : "Save";
    button.setAttribute("aria-pressed", String(isSaved));
    updateSavedCount();
}

tourList.addEventListener("click", handleSaveClick);

renderCards();