let ads = ["gay.png", "kanye-west.png", "kiss.png", "mail.png", "virus.png", "love.png", "diva.png", "giftcard.png"];

let openPopupAmount = 5;

let allAds = [];

$(document).ready(() => {
    $("#custom-ad").click(() => {
        // remove all ads
        allAds.forEach((ad) => {
            document.body.removeChild(ad);
            openPopupAmount -= 1;

            $("#custom-ad").css("top", "-50%");
            $("#custom-ad").css("left", "50%");
        });
        allAds = [];
    })
});

class PopupWindow {
  constructor() {
    this.adimage = ads[Math.floor(Math.random() * ads.length)];

    this.open();
  }

  open() {
    // if (allAds.length >= 5) {
    let random = Math.random();
    if (random < 0.2) {
        // custom ad!
        $("#custom-ad").css("top", "50%");
        $("#custom-ad").css("left", "50%");
        return
       
    }
    // get random position within 1/4th of the screen
    let x = Math.floor(Math.random() * window.innerWidth);
    let y = Math.floor(Math.random() * window.innerHeight);

    if (x < 100) x = 100;
    if (y < 100) y = 100;
    if (x > window.innerWidth - 100) x = window.innerWidth - 100;
    if (y > window.innerHeight - 100) y = window.innerHeight - 100;

    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = x + "px";
    container.style.top = y + "px";
    container.style.transform = "translate(-50%, -50%)";

    container.style.backgroundColor = "white";
    container.style.border = "2px solid blue";
    container.style.zIndex = "1000";
    container.style.padding = "1px";
    container.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
    container.style.textAlign = "center";
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.alignItems = "center";

    container.style.zIndex = 1000 + openPopupAmount;

    const adImg = document.createElement("img");
    adImg.src = "assets/ads/" + this.adimage;
    adImg.style.width = "300px";
    adImg.style.height = "150px";
    container.appendChild(adImg);

    // click here button
    const aRef = document.createElement("a");
    aRef.href = "https://youtu.be/7tliV9bHe7s?si=3TuDwsvewcsBbaP1";
    aRef.target = "_blank";
    aRef.innerText = "Click Here!";
    container.appendChild(aRef);

    const closeButton = document.createElement("button");
    closeButton.innerText = "CLose";
    closeButton.onclick = () => {
      document.body.removeChild(container);
        openPopupAmount -= 1;
        allAds = allAds.filter((ad) => ad !== container);
    };
    container.appendChild(closeButton);
    document.body.appendChild(container);

    const errorAudio = document.getElementById("error");
    errorAudio.currentTime = 0; // Rewind to the start
    errorAudio.play();

    openPopupAmount += 1;
    allAds.push(container);
  }
}
