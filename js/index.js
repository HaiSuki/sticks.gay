videos = [
  "e1OWVKtAp7s", // youtube id,
  "_PRaywfa1LE",
  "CJATWt1KbMA",
  "BbeeuzU5Qc8",
  "g6LoC9KUVtI",
  "vrQWhFysPKY",
  "mco3UX9SqDA",
  "lwrJNXRpXYI",
  "51GIxXFKbzk",
];

document.addEventListener(
  "click",
  (event) => {
    confetti({
      position: {
        x: event.clientX,
        y: event.clientY,
      },
    });
  },
  {
    passive: true,
    capture: true,
  },
);

$(document).ready(function () {
  playingVideo = "";

  // select random video
  const randomIndex = Math.floor(Math.random() * videos.length);
  playingVideo = videos[randomIndex];

  function changeVideo() {
    const youtubeFrame = document.querySelector("iframe");
    youtubeFrame.src = `https://www.youtube.com/embed/${playingVideo}?autoplay=1&mute=1&loop=1&playlist=${playingVideo}`;
  }

  changeVideo();

  // scorll to top

  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  $(document).keypress(function (event) {
    if (event.which === 13) {
      // 13 is the keycode for Enter
      $("body").css("background-image", "url('../assets/sukibg.gif')");
      $("body").css("overflow", "auto");

      $(".kanyewest").fadeOut(500);
    }
  });

  $("#refresh").click(function () {
    // ensure not getting same video
    let newVideo;
    do {
      newVideo = videos[Math.floor(Math.random() * videos.length)];
    } while (newVideo === playingVideo);
    playingVideo = newVideo;
    changeVideo();
  });

  $("#oneko").click(function () {
    console.log("Meow!");
    const meowAudio = document.getElementById("meow");
    meowAudio.currentTime = 0; // Rewind to the start
    meowAudio.play();
  });

  $("#kwest").click(function () {
    $("body").css("background-image", "url('../assets/sukibg.gif')");
    $("body").css("overflow", "auto");

    $(".kanyewest").fadeOut(500);
  });

  // blinkies from length 8
  blinkies = Array.from({ length: 14 }, (_, i) => i + 1); // [1, 2, 3, ..., 8] + .png/.gif is a blinkie
  gifBlinkies = [9, 10, 11, 12, 13, 14]; // these are gifs
  blinkies.forEach((num) => {
    // check if gif or png
    const isGif = gifBlinkies.includes(num);

    $("#blinkies").append(
      `<div class="slide" style="display: ${num === 1 ? "block" : "none"};position: fixed; top: 85%; left: 0;z-index: 5;">
            <img src="assets/blinkies/${num}.${isGif ? "gif" : "png"}" alt="blinkie${num}" style="height: 15vh; width: 100vw;" />
        </div>`,
    );
  });

  let currentIndex = 0;
  const slides = document.querySelectorAll(".slide");
  const totalSlides = slides.length;
  setInterval(() => {
    slides[currentIndex].style.display = "none";
    currentIndex = (currentIndex + 1) % totalSlides;
    slides[currentIndex].style.display = "block";
  }, 2000);

  // random popup within 10-15 seconds
  setInterval(
    () => {
      // check if kanyewest is gone
      if ($(".kanyewest").is(":visible")) return;
      new PopupWindow();
    },
    Math.floor(Math.random() * 5000) + 10000,
    // 100

  );
});
