const gameBoard = document.getElementById("game-board");
const congratsBox = document.getElementById("congrats");

// Create 18 pairs (36 cards total for 6x6)
const totalCards = 36;
const values = [];
for (let i = 1; i <= totalCards / 2; i++) {
  values.push(i, i);
}

// Shuffle
values.sort(() => Math.random() - 0.5);

let flippedCards = [];
let lockBoard = false;
let matchedCount = 0;

// Generate cards
values.forEach(value => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">${value}</div>
      <div class="card-back">?</div>
    </div>
  `;
  gameBoard.appendChild(card);

  card.addEventListener("click", () => {
    if (lockBoard || card.classList.contains("matched") || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      lockBoard = true;
      const [card1, card2] = flippedCards;
      const val1 = card1.querySelector(".card-front").textContent;
      const val2 = card2.querySelector(".card-front").textContent;

      if (val1 === val2) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedCount += 2;
        flippedCards = [];
        lockBoard = false;

        // Check for win
        if (matchedCount === totalCards) {
          showCongratulations();
        }
      } else {
        setTimeout(() => {
          card1.classList.remove("flipped");
          card2.classList.remove("flipped");
          flippedCards = [];
          lockBoard = false;
        }, 1000);
      }
    }
  });
});

// 🎉 Show Congratulations + confetti
function showCongratulations() {
  congratsBox.classList.remove("hidden");

  // Fire confetti continuously for 3 seconds
  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
