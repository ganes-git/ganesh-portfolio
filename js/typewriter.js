const phrases = [
  "ECE Undergrad @ RMD Engineering College",
  "Embedded Systems Enthusiast",
  "IoT & Wireless Sensor Network Builder",
  "AI-Powered Project Developer",
  "Research Presenter | Hackerz'26 & OZMENTA'26"
];

let i = 0;
let j = 0;
let isDeleting = false;
let typewriterText = '';
const textElement = document.querySelector('.typewriter-text');

function type() {
  if (!textElement) return;

  const currentPhrase = phrases[i];

  if (isDeleting) {
    typewriterText = currentPhrase.substring(0, j - 1);
    j--;
  } else {
    typewriterText = currentPhrase.substring(0, j + 1);
    j++;
  }

  textElement.innerHTML = typewriterText;

  let speed = isDeleting ? 40 : 80;

  if (!isDeleting && j === currentPhrase.length) {
    speed = 2500;
    isDeleting = true;
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i++;
    if (i === phrases.length) {
      i = 0;
    }
    speed = 500;
  }

  setTimeout(type, speed);
}

document.addEventListener('DOMContentLoaded', () => {
  if (textElement) {
    setTimeout(type, 1000);
  }
});
