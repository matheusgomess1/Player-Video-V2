const videos = [
  "/videos/video1.mp4",
  "/videos/video2.mp4",
  "/videos/video3.mp4",
];

let currentIndex = 0;

const video = document.getElementById("video");
const list = document.getElementById("video-list");
const progress = document.getElementById("progress-bar");
const currentTimeDisplay = document.getElementById("current-time");
const totalTimeDisplay = document.getElementById("total-time");

function loadVideo(index) {
  currentIndex = index;
  video.src = videos[index];
  video.play();
  highlightSelected();
}

function highlightSelected() {
  [...list.children].forEach((li, i) => {
    li.classList.toggle("selected", i === currentIndex);
  });
}

videos.forEach((v, i) => {
  const li = document.createElement("li");
  li.textContent = `Vídeo ${i + 1}`;
  li.onclick = () => loadVideo(i);
  list.appendChild(li);
});

video.onloadedmetadata = () => {
  progress.max = video.duration;
  totalTimeDisplay.textContent = formatTime(video.duration);
};

video.ontimeupdate = () => {
  progress.value = video.currentTime;
  currentTimeDisplay.textContent = formatTime(video.currentTime);
};

progress.oninput = () => {
  video.currentTime = progress.value;
};

document.getElementById("forward10").onclick = () => {
  video.currentTime += 10;
};

document.getElementById("back10").onclick = () => {
  video.currentTime -= 10;
};

document.getElementById("next").onclick = () => {
  if (currentIndex < videos.length - 1) loadVideo(currentIndex + 1);
};

document.getElementById("prev").onclick = () => {
  if (currentIndex > 0) loadVideo(currentIndex - 1);
};

video.onended = () => {
  if (currentIndex < videos.length - 1) loadVideo(currentIndex + 1);
};

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

loadVideo(0);
