const shuffleBtn   = document.getElementById("shuffleBtn");
const input        = document.getElementById("count");
const palette      = document.querySelector(".palette");
const gradientBox  = document.querySelector(".gradientBox");
const gradientBtn  = document.querySelector(".gradientBtn");

let lastCopiedBtn = null; 

// ---------- Helpers ----------
const rgbToHex = rgb => "#" + rgb.match(/\d+/g)
    .map(num => (+num).toString(16).padStart(2, "0"))
    .join("").toUpperCase();

const randomRGB = () => `rgb(${[...Array(3)].map(() => Math.floor(Math.random() * 256)).join(",")})`;

const clearPalette = () => palette.replaceChildren();

function copyHex(button) {
  const hex = button.closest(".card").querySelector(".hexValue").textContent.trim();

  navigator.clipboard.writeText(hex)
    .then(() => {
      button.textContent = "✅ Copied!";
      lastCopiedBtn = button;
    })
    .catch(err => {
      console.error("Clipboard write failed:", err);
      button.textContent = "❌ Error";
    });
}

function toggleLock(button) {
  const isLocked = button.classList.toggle("locked");
  button.classList.toggle("unlocked", !isLocked);
  button.textContent = isLocked ? "🔒 Locked" : "🔓 Unlock";
  return isLocked;
}

// ---------- Core ----------
function createCard() {
  const card = document.createElement("div");

  card.className = "card";
  const color = randomRGB();
  card.style.backgroundColor = color;

  // Color preview box
  const colorDisplay = document.createElement("div");
  colorDisplay.className = "colorDisplay";
  colorDisplay.style.backgroundColor = color;

  // HEX container
  const hexContainer = document.createElement("div");
  hexContainer.className = "hex";

  const hexValue = document.createElement("span");
  hexValue.className = "hexValue";
  hexValue.textContent = rgbToHex(color);

  // Copy button
  const copyBtn = document.createElement("button");
  copyBtn.className = "copyBtn";
  copyBtn.title = "Copy HEX";
  copyBtn.textContent = "📋 Copy";

  // Lock button 
  const lockBtn = document.createElement("button");
  lockBtn.className = "lockBtn unlocked"; 
  lockBtn.textContent = "🔓 Unlock";

  lockBtn.addEventListener("click", () => toggleLock(lockBtn));

  // DOM structure
  hexContainer.appendChild(hexValue);
  hexContainer.appendChild(copyBtn);
  hexContainer.appendChild(lockBtn);

  card.appendChild(colorDisplay);
  card.appendChild(hexContainer);

  palette.appendChild(card);
}

function renderCards(count) {
  clearPalette();
  for (let i = 0; i < count; i++) createCard();
}

function setRandomColors(){
  document.querySelectorAll(".card").forEach(card => {
    const lockBtn = card.querySelector(".lockBtn");
    if (lockBtn.classList.contains("locked")) return;

    const newColor = randomRGB();
    card.style.backgroundColor = newColor;
    card.querySelector(".hexValue").textContent = rgbToHex(newColor);
    card.querySelector(".colorDisplay").style.backgroundColor = newColor;
  });
}

function applyGradient() {
  const colors = Array.from(document.querySelectorAll(".card"))
    .map(card => getComputedStyle(card).backgroundColor);
  const gradient = `linear-gradient(90deg, ${colors.join(",")})`;

  gradientBox.style.background = gradient;
  gradientBtn.style.background = gradient;
}

// ---------- Event Delegation ----------
palette.addEventListener("click", e => {
  const target = e.target;

  if (lastCopiedBtn && lastCopiedBtn !== target) {
    lastCopiedBtn.textContent = "📋 Copy";
    lastCopiedBtn = null;
  }

  if (target.classList.contains("copyBtn")) {
    copyHex(target);
  }

  if (target.classList.contains("lockBtn")) {
    toggleLock(target);
  }
});

document.addEventListener("click", e => {
  if (
    lastCopiedBtn &&
    !e.target.classList.contains("copyBtn") &&
    !e.target.closest(".card")
  ) {
    lastCopiedBtn.textContent = "📋 Copy";
    lastCopiedBtn = null;
  }
});

// ---------- Event Listeners ----------
input.addEventListener("input", () => {
  const count = parseInt(input.value, 10) || 0;
  renderCards(count);
  setRandomColors();
});

shuffleBtn.addEventListener("click", setRandomColors);
gradientBtn.addEventListener("click", applyGradient);

window.addEventListener("DOMContentLoaded", () => {
  const initial = parseInt(input.value, 10) || 5;
  renderCards(initial);
  setRandomColors();
});
