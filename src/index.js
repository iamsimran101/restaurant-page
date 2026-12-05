// src/contact.js
import "./style.css";
import loadHome from "./home.js";
import loadContact from "./contact.js";
import loadMenu from "./menu.js";

// Show the home page loader when the site first loads
loadHome();

document.getElementById("home-btn").addEventListener("click", loadHome);
document.getElementById("menu-btn").addEventListener("click", loadMenu);
document.getElementById("contact-btn").addEventListener("click", loadContact);

//tab switching logic is applied to index.js because this is the entry point! 