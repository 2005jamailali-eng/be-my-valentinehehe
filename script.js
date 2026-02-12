// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Elements for Flowers button
const flowersBtn = document.getElementById("flowers-btn");
const flowersImg = document.getElementById("flowers-img");

// ------------------------ Envelope Click ------------------------
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// ------------------------ Move NO button ------------------------
noBtn.addEventListener("mouseover", () => {
    const distance = 200;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// ------------------------ YES button click ------------------------
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    catImg.src = "cat_dance.gif";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";

    // Show the Flowers button
    flowersBtn.style.display = "inline-block"; 
});

// ------------------------ Flowers button click ------------------------
flowersBtn.addEventListener("click", () => {
    // Hide letter window content
    finalText.style.display = "none";
    flowersBtn.style.display = "none";
    catImg.style.display = "none";
    title.textContent = "🌸 Surprise! 🌸";

    // Show flower image bigger
    flowersImg.src = "flowers.png"; // make sure this PNG is in the same folder
    flowersImg.style.display = "block";
    flowersImg.style.width = "600px"; // bigger
});
