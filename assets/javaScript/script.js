const title = document.getElementById("title");
const description = document.getElementById("description");
const image = document.getElementById("image");

const btnBeach = document.getElementById("btnBeach");
const btnMountain = document.getElementById("btnMountain");
const btnCity = document.getElementById("btnCity");

btnBeach.addEventListener("click", () => {
    title.textContent = "Beach 🏝️";
    description.textContent = "You are at a sunny beach, feeling the ocean breeze.";
    image.src = "assets/images/beach.jpg";
});

btnMountain.addEventListener("click", () => {
    title.textContent = "Mountain ⛰️";
    description.textContent = "You climbed to the top and breathe in the fresh mountain air.";
    image.src = "assets/images/mountain.jpg";
});

btnCity.addEventListener("click", () => {
    title.textContent = "City 🏙️";
    description.textContent = "The city lights shine brightly as night falls.";
    image.src = "assets/images/city.jpg";
});
