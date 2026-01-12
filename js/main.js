const playButton = document.getElementById("playButton");
const video = document.getElementById("introVideo");

playButton.addEventListener("click", () => {
    playButton.style.display = "none";
    video.style.display = "block";
    video.play();
});
