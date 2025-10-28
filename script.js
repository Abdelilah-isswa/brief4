let cards = document.getElementsByClassName("card");
console.log(cards.length);
const images = [
    "img1.webp",
    "img2.webp",
    "img3.webp",
    "img4.webp"
];
console.log(images[0]);
for (let i = 0; i < cards.length; i++) {
    let clickcounter = 0;
    cards[i].addEventListener("click", function () {
        clickcounter++;
        if (clickcounter % 2 === 1) {
            this.style.backgroundImage = "url('img/img2.webp')";

        } else {
            this.style.backgroundImage = "url('img/img4.webp')";

        }
        console.log(1);

        this.classList.toggle("rotate");
    })

}

