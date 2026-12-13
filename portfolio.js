
/*
    Assignment: Creating Scalable Foundations
    Author: Desiree Elzey
    Date: 12-13-2026
    Purpose: 5.9 project
*/

// Create an array of custom project objects
const projectArray = [

    {
        title: "Visit Counter",
        summary: "A webpage that tracks user visits using JavaScript cookies and displays information about previous visits.",
        image: "https://placehold.co/600x400/23395d/ffffff?text=Visit+Counter",
        repository: "https://github.com/YOUR-GITHUB-USERNAME/Visit-Counter"
    },

    {
        title: "Form Validation",
        summary: "A signup form that uses jQuery and validator.js to check user information and display live error messages.",
        image: "https://placehold.co/600x400/2878c7/ffffff?text=Form+Validation",
        repository: "https://github.com/YOUR-GITHUB-USERNAME/Form-Validation"
    },

    {
        title: "Road Trip Summary",
        summary: "A road trip calculator that calculates total miles traveled and fuel economy while saving information in browser storage.",
        image: "https://placehold.co/600x400/426b54/ffffff?text=Road+Trip+Summary",
        repository: "https://github.com/YOUR-GITHUB-USERNAME/Road-Trip-Summary"
    },

    {
        title: "Bill Splitter",
        summary: "A JavaScript calculator that determines tips and divides restaurant bills evenly between multiple people.",
        image: "https://placehold.co/600x400/76558c/ffffff?text=Bill+Splitter",
        repository: "https://github.com/YOUR-GITHUB-USERNAME/Bill-Splitter"
    },

    {
        title: "Shipping Calculator",
        summary: "A JavaScript project that uses user input and mathematical calculations to determine shipping information.",
        image: "https://placehold.co/600x400/9b653e/ffffff?text=Shipping+Calculator",
        repository: "https://github.com/YOUR-GITHUB-USERNAME/Shipping-Calculator"
    }

];

// Check whether project data already exists in session storage
let savedProjects = sessionStorage.getItem("portfolioProjects");

// If no saved data exists, store the original project array
if (savedProjects === null) {

    sessionStorage.setItem(
        "portfolioProjects",
        JSON.stringify(projectArray)
    );

    savedProjects = JSON.stringify(projectArray);
}

// Retrieve and convert stored JSON information back into an array
let projects;

try {
    projects = JSON.parse(savedProjects);

    if (!Array.isArray(projects)) {
        throw new Error("Invalid project data.");
    }

} catch (error) {

    // Restore the original project data if saved information is invalid
    projects = projectArray;

    sessionStorage.setItem(
        "portfolioProjects",
        JSON.stringify(projectArray)
    );
}

// Select the project section from the HTML page
const projectContainer = document.getElementById("projectContainer");

// Loop through the project array and create project cards
projects.forEach(function(project) {

    // Create a card for each project
    const card = document.createElement("div");
    card.className = "project-card";

    // Create the project image
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;
    image.loading = "lazy";

    // Create the project title
    const title = document.createElement("h3");
    title.textContent = project.title;

    // Create the project summary
    const summary = document.createElement("p");
    summary.textContent = project.summary;

    // Create the repository link
    const link = document.createElement("a");
    link.href = project.repository;
    link.textContent = "View Repository";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Add all elements to the project card
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(summary);
    card.appendChild(link);

    // Add the completed card to the webpage
    projectContainer.appendChild(card);

});

// Create an array of technologies and skills
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "jQuery",
    "JSON",
    "GitHub",
    "DOM Manipulation"
];

// Select the skills list from the HTML page
const skillsList = document.getElementById("skillsList");

// Loop through the skills array and display each skill
skills.forEach(function(skill) {

    const listItem = document.createElement("li");

    listItem.textContent = skill;

    skillsList.appendChild(listItem);

});