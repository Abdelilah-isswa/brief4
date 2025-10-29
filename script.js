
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
let x = 1;
let y = 1;
const shuffledImages = shuffle(images);

let cards = document.querySelectorAll(".son");
let firstCard = null;
let secondCard = null;
let lockBoard = false;

cards.forEach((card, index) => {
    card.dataset.image = shuffledImages[index];
    

    card.addEventListener("click", () => {

        card.style.background = `url('${card.dataset.image}')`;
        card.classList.add("bg-rot");

        if (!firstCard) {
            firstCard = card;
            return;
        }

        secondCard = card;
        lockBoard = true;

        score = document.querySelector(".score");
        totaltry = document.querySelector(".totaltry");
        if (firstCard.dataset.image === secondCard.dataset.image) {
            console.log(x)
            score.innerHTML = "<p>score :<p>" + x;
            console.log(x)
            x++;
            console.log(x)
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        } else {
            totaltry.innerHTML = "<p>total try :<p>" + y;
            y++;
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
        
                    if (x === 4) {
            alert("You win");

           
            x = 0;
            y = 0;
            score.innerHTML = "<p>Score: 0</p>";
            totaltry.innerHTML = "<p>Total tries: 0</p>";

         
           cards.forEach((c, i) => {
               c.style.background = "";
                c.classList.remove("bg-rot");
           });

         
        

            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }

   



    });
});


