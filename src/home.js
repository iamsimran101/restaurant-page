// src/home.js

export default function loadHome() {
  console.log("home.js loaded!"); 
  const content = document.getElementById("content");

  // Clear anything currently inside #content
  content.innerHTML = "";

  // 1. Create a headline
  const headline = document.createElement("h1");
  headline.textContent = "Welcome to Our Restaurant!";
  content.appendChild(headline);

  // 2. Create a paragraph
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "We serve the most delicious food in town. Come and enjoy our cozy atmosphere and friendly service.";
  content.appendChild(paragraph);

  // 3. Create an image (optional but recommended by the project)
  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400";
  image.alt = "Our Restaurant";
  content.appendChild(image);
}