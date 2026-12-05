export default function loadMenu() {
  console.log("menu.js loaded!"); 
  const content = document.getElementById("content");

  // Clear anything currently inside #content
  content.innerHTML = "";

  // 1. Create a headline
  const headline = document.createElement("h1");
  headline.textContent = "Menu of our restaurant ";
  content.appendChild(headline);

  // 2. Create a paragraph
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "We serve different food from dessert to drinks";
  content.appendChild(paragraph);

  // 3. Create an image (optional but recommended by the project)
  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
  image.alt = "Our Restaurant"; 
  content.appendChild(image);
}