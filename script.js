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
let heading = document.getElementById("userName");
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
}