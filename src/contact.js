// src/contact.js

export default function loadContact() {
  console.log("contact.js loaded!");

  const content = document.getElementById("content");

  // Clear anything currently inside #content
  content.innerHTML = "";

  // 1. Headline
  const headline = document.createElement("h1");
  headline.textContent = "Contact Us";
  content.appendChild(headline);

  // 2. Contact info (Nepal details)
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "📍 Thamel, Kathmandu, Nepal | 📞 +977-1-0077007 | ✉️ hello@examplerestaurant.com.np";
  content.appendChild(paragraph);

  // 3. Opening hours
  const hours = document.createElement("p");
  hours.textContent = "🕐 Open Daily: 10:00 AM – 10:00 PM (NPT)";
  content.appendChild(hours);

  // 4. Image
  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400";
  image.alt = "Kathmandu, Nepal";
  content.appendChild(image);
}
