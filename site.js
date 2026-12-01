const video = document.querySelector("#gameplay-video");
const play = document.querySelector("[data-play]");

if (video && play) {
  if (video.canPlayType("video/mp4")) play.hidden = false;

  const startVideo = () => {
    play.hidden = true;
    video.play().catch(() => {
      video.focus({ preventScroll: true });
    });
  };

  play.addEventListener("click", startVideo);
  document.querySelector("[data-watch]")?.addEventListener("click", startVideo);
  video.addEventListener("play", () => { play.hidden = true; });
}

const gallery = document.querySelector(".gallery");
if (gallery && typeof gallery.showModal === "function") {
  const preview = gallery.querySelector("img");
  const caption = gallery.querySelector("#gallery-caption");

  document.querySelectorAll("[data-gallery]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = link.dataset.caption;
      caption.textContent = link.dataset.caption;
      gallery.showModal();
    });
  });

  gallery.addEventListener("click", (event) => {
    if (event.target === gallery) gallery.close();
  });
}
