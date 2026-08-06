console.log("My script is running");
console.log("Javascript is connected!");

let githubButton = document.getElementById("githubBtn");
console.log(githubButton);

githubButton.textContent = "Visit My GitHub";

// Add an event listener to the button, meaning listen for something to happen.
githubButton.addEventListener("click" , function() {
    console.log("Github Button clicked!");
});

githubButton.addEventListener("mouseover", function() {
    console.log("Mouse is over the GitHub button!");
    githubButton.textContent = "Thanks for visiting!";
});
githubButton.addEventListener("mouseout", function() {
    githubButton.textContent = "Visit My GitHub";
});

//using variables with webpage
let heading = document.getElementById("name");
console.log(heading.textContent);

let themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function() {
     document.body.classList.toggle("dark");

     if (document.body.classList.contains("dark")) {
            themeButton.textContent = "Toggle Light Mode";
            localStorage.setItem("theme", "dark");
     } else {
            themeButton.textContent = "Toggle Dark Mode";
            localStorage.setItem("theme" , "light");
     }
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Toggle Light Mode";
    console.log("button clicked");
}



let profile = {
    name: "Rehman",
    role: "Frontend Developer",
    location: "Barcelona, Spain",
    github: "https://github.com/rehmaan-baig",
    skills: ["HTML", "CSS", "JavaScript", "Git"]
};

let nameElement = document.getElementById("name");
let roleElement = document.getElementById("role");
let locationElement = document.getElementById("location");
githubButton.href = profile.github;
console.log(githubButton.href);

nameElement.textContent = profile.name;
roleElement.textContent = profile.role;
locationElement.textContent = profile.location;

console.log(nameElement.textContent);
console.log(roleElement.textContent);
console.log(locationElement.textContent);

let skillsList = document.getElementById("skillsList");

for (let i = 0; i < profile.skills.length; i++) {

    console.log(profile.skills[i]);

    let skill = document.createElement("li");

    skill.textContent = profile.skills[i];

    skillsList.appendChild(skill);

}