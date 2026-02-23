const cardContainer = document.getElementById("cardContainer");
const summary = document.getElementById("summary");
const resultText = document.getElementById("resultText");
const likedCatsContainer = document.getElementById("likedCats");

let cats = [];
let likedCats = [];
let currentIndex = 0;

async function fetchCats() {
  for (let i = 0; i < 10; i++) {
    cats.push(`https://cataas.com/cat?random=${i}`);
  }
  renderCards();
}

function renderCards() {
  cats.forEach((cat, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.backgroundImage = `url(${cat})`;
    card.style.zIndex = cats.length - index;
    addSwipe(card, index);
    cardContainer.appendChild(card);
  });
}

function addSwipe(card, index) {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    const threshold = 120;
  
    function start(e) {
      isDragging = true;
      startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
      currentX = startX;
      card.style.transition = "none";
    }
  
    function move(e) {
      if (!isDragging) return;
  
      if (e.type.includes("touch")) {
        currentX = e.touches[0].clientX;
      } else {
        currentX = e.clientX;
      }
  
      const diff = currentX - startX;
      card.style.transform = `translateX(${diff}px) rotate(${diff * 0.05}deg)`;
    }
    function nextCard() {
        currentIndex++;
      
        if (currentIndex >= cats.length) {
          showSummary();
        }
      }
      
      function showSummary() {
        cardContainer.style.display = "none";

        summary.classList.remove("hidden");
        resultText.innerText = `You liked ${likedCats.length} out of ${cats.length} cats!`;
      
        likedCatsContainer.innerHTML = "";
      
        likedCats.forEach(cat => {
          const img = document.createElement("img");
          img.src = cat;
          likedCatsContainer.appendChild(img);
        });
      }
       
      
    function end() {
      if (!isDragging) return;
      isDragging = false;
  
      const diff = currentX - startX;
      card.style.transition = "transform 0.3s ease";
  
      if (diff > threshold) {
        likedCats.push(cats[index]);
        card.style.transform = "translateX(600px) rotate(20deg)";
        setTimeout(() => {
          card.remove();
          nextCard();
        }, 300);
      } else if (diff < -threshold) {
        card.style.transform = "translateX(-600px) rotate(-20deg)";
        setTimeout(() => {
          card.remove();
          nextCard();
        }, 300);
      } else {
        card.style.transform = "translateX(0) rotate(0)";
      }
    }
       
    // Mouse
    card.addEventListener("mousedown", start);
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", end);
  
    // Touch
    card.addEventListener("touchstart", start);
    card.addEventListener("touchmove", move);
    card.addEventListener("touchend", end);
  }
  function restart() {
    location.reload();
  }     
fetchCats();