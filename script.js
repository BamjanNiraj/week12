const hobbyImages = [
    "https://res.cloudinary.com/dcua3egsn/image/upload/f_auto,q_auto/SWVN1357_z4uew0",
    "https://res.cloudinary.com/dcua3egsn/image/upload/f_auto,q_auto/BOOG9390_1_wt1fxm",
    "https://res.cloudinary.com/dcua3egsn/image/upload/f_auto,q_auto/kids-playing-soccer-football_riq7nq",
];

let currentIndex = 0;

const galleryImg = document.getElementById("gallery-img");
const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", function() {
    
    currentIndex = currentIndex + 1;

    
    if (currentIndex >= hobbyImages.length) {
        currentIndex = 0; 
    }

    
    galleryImg.src = hobbyImages[currentIndex];
    
    console.log("Current Image Index:", currentIndex, "URL:", hobbyImages[currentIndex]);
});console.log('Hello!');
// 1. Select the necessary elements from the DOM
const toggleButton = document.querySelector("#dark-mode-toggle");
const bodyElement = document.querySelector("body");

// 2. Add an event listener to listen for 'click' events on the button
toggleButton.addEventListener("click", function() {
    
    // 3. Toggle the 'dark-mode' class on the body element
    bodyElement.classList.toggle("dark-mode");
    
    // Optional Enhancement: Change the button text based on the current mode
    if (bodyElement.classList.contains("dark-mode")) {
        toggleButton.textContent = "Switch to Light Mode";
        console.log("Dark mode activated"); // Helps with verifying no red errors in console
    } else {
        toggleButton.textContent = "Switch to Dark Mode";
        console.log("Light mode activated");
    }
    
});