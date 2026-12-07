// Get all tab buttons
const tabButtons = document.querySelectorAll('.tab-button');

// Get all tab content sections
const tabContents = document.querySelectorAll('.tab-content');

// Function to switch between tabs
function showTab(tabId) {

    // Hide all tab sections
    tabContents.forEach(function(section) {
        section.classList.remove('active');
    });

    // Remove active styling from all buttons
    tabButtons.forEach(function(button) {
        button.classList.remove('active');
    });

    // Show the selected section
    document.getElementById(tabId).classList.add('active');

    // Highlight the selected button
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
}

tabButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const tabId = button.getAttribute('data-tab');
        showTab(tabId);
    });
});

    // Store presentation information in an array
const presentations = [
    {
        title: "Biological Mechanisms Behind Human Connection",
        category: "Oral"
    },
    {
        title: "Practicality of Bio-Specimen Collection",
        category: "Oral"
    },
    {
        title: "Time-To-Exhaustion Exercise Paradigm Disrupts Diurnal Testosterone in Saliva",
        category: "Poster"
    },
   {
    title: "Blame, Responsibility, and Mental Illness",
    category: "Oral"
},
{
    title: "Importance of 11β-hydroxysteroid dehydrogenase; how Maternal Stress Impacts the Endocrine Function of the Fetal-Placental Unit (in Rats)",
    category: "Oral"
},
{
    title: "Female Sexual Behavior– A critique of our Measures",
    category: "Oral"
},
{
    title: "Time-To-Exhaustion Exercise Paradigm Disrupts Diurnal Testosterone in Saliva",
    category: "Poster"
}
];
// Filter presentations by category
function filterPresentations(category) {

    if (category === "All") {
        return presentations;
    }

    return presentations.filter(function(presentation) {
        return presentation.category === category;
    });
}

// Get the filter menu and presentation groups
const presentationFilter = document.getElementById("presentation-filter");
const posterPresentations = document.getElementById("poster-presentations");
const oralPresentations = document.getElementById("oral-presentations");

// Display presentations based on selected category
function displayPresentations(category) {

    // Get matching presentations from the array
    const filteredPresentations = filterPresentations(category);

    // Show or hide presentation groups
    if (category === "All") {
        posterPresentations.style.display = "block";
        oralPresentations.style.display = "block";
    }
    else if (category === "Poster") {
        posterPresentations.style.display = "block";
        oralPresentations.style.display = "none";
    }
    else if (category === "Oral") {
        posterPresentations.style.display = "none";
        oralPresentations.style.display = "block";
    }

    // Check how many presentations match
    console.log("Matching presentations:", filteredPresentations.length);
}

// Listen for changes to the dropdown
presentationFilter.addEventListener("change", function() {
    displayPresentations(presentationFilter.value);
});

// Display all presentations when the page loads
displayPresentations("All");