
const images = [
    "img/img1.webp",
    "img/img1.webp",
    "img/img2.webp",
    "img/img2.webp",
    "img/img3.webp",
    "img/img3.webp"
];


function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
 }


const shuffledImages = shuffle(images);

let cards = document.querySelectorAll(".son");
let firstCard = null;
 let secondCard = null;
  let lockBoard = false;

cards.forEach((card, index) => {
    card.dataset.image = shuffledImages[index]; 
    console.log(cards)

    card.addEventListener("click", () => {
      
        card.style.background = `url('${card.dataset.image}')`;
         card.classList.add("bg-rot"); 

        if (!firstCard) {
      firstCard = card;
            return;
        }

        secondCard = card;
        lockBoard = true;

       
        if (firstCard.dataset.image === secondCard.dataset.image) {
        firstCard = null;
            secondCard = null;
          lockBoard = false;
        } else {
            
            setTimeout(() => {
                firstCard.style.background = "";
                secondCard.style.background = "";
                firstCard.classList.remove("bg-rot");
                secondCard.classList.remove("bg-rot");
    firstCard = null;
                secondCard = null;
                lockBoard = false;
            }, 1000);
        }
    });
});


