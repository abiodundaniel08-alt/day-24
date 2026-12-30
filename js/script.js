const heading =
document.querySelector("h1");
const paragraph =
document.querySelector("p");
const button =
document.querySelector("button");
const calmButton =
document.querySelector("#calmButton");
const list =
document.querySelector("ul");
const image =
document.querySelector("img");
heading.textContent = "Hello from JavaScript";
heading.style.color = "blue";
paragraph.style.backgroundColor = "lightblue";
heading.classList.add("highlight");
heading.classList.remove("highlight");
heading.classList.toggle("highlight");
button.addEventListener("click", function() {
    heading.textContent = "I am feeling happy today!";
    document.body.style.backgroundColor = "lightpink";
    heading.classList.toggle("highlight");
    image.setAttribute("src", "images/happy.png");
    image.setAttribute("alt", "A smiling woman");
})
const item =
document.createElement("li");
item.textContent = "I am learning JavaScript";
list.appendChild(item);
const item2 =
document.createElement("li");
item2.textContent = "I can manipulate the DOM";
list.appendChild(item2);
item2.remove();
calmButton.addEventListener("click", function() {
    heading.textContent = "I am feeling calm today!";
    document.body.style.backgroundColor = "lightblue";
    heading.classList.remove("highlight");
    image.setAttribute("src", "images/calm.png");
    image.setAttribute("alt", "A peaceful nature landscape");
})