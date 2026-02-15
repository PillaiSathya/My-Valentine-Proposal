document.addEventListener("DOMContentLoaded", function () {

    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const finalYesBtn = document.getElementById("finalYesBtn");

    const firstScreen = document.getElementById("firstScreen");
    const secondScreen = document.getElementById("secondScreen");
    const videoScreen = document.getElementById("videoScreen");

    const secondMessage = document.getElementById("secondMessage");
    const video = document.getElementById("proposalVideo");
    const music = document.getElementById("bgMusic");

    /* 💖 Falling Hearts */
    const heartsContainer = document.getElementById("hearts");

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 300);

    /* NO runs away */
    noBtn.addEventListener("mouseover", function () {
        const x = Math.random() * 250;
        const y = Math.random() * 150;
        noBtn.style.position = "absolute";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    });

    /* First YES */
    yesBtn.addEventListener("click", function () {

        firstScreen.style.display = "none";
        secondScreen.style.display = "block";

        music.play();

        secondMessage.innerHTML =
            "Nee en life la vandhadhu en biggest blessing ❤️<br><br>" +
            "Un kooda irukkara every moment enaku romba precious…<br><br>" +
            "From strangers to soulmates… namma story romba special 🥹💖<br><br>" +
            "Ready for the next step?";
    });

    /* Final YES */
    finalYesBtn.addEventListener("click", function () {

    secondScreen.style.display = "none";
    videoScreen.style.display = "block";

    // Stop background music
    music.pause();
    music.currentTime = 0;

    // Play video
    video.load();
    video.play();
});

});
