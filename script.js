const intro = document.getElementById("intro");
const introWord = document.getElementById("intro-word");

// Switching the class on #intro is what moves the animation forward.
// The CSS decides what each phase looks like.
function setPhase(phase) {
  intro.className = `intro intro--${phase}`;
}

function playIntro() {
  // Reopening or refreshing the page should always start at the top
  window.scrollTo(0, 0);

  // No scrolling while the intro is playing
  document.body.style.overflow = "hidden";

  // 0.0s: "Mehran" fades in
  setPhase("first");

  // 1.2s: the box slides over the word
  setTimeout(() => setPhase("cover"), 1200);

  // 1.8s: the box is covering the word, so we swap it without anyone seeing
  setTimeout(() => {
    introWord.textContent = "Bayyüz";
    setPhase("reveal");
  }, 1800);

  // 3.2s: black screen slides up and the page animations start
  setTimeout(() => {
    setPhase("leave");
    document.body.classList.add("ready");
  }, 3200);

  // 4.0s: intro is off screen, remove it
  setTimeout(() => {
    intro.remove();
    document.body.style.overflow = "";
  }, 4000);
}

// Wait for the title font, otherwise the first word would flash in a fallback font.
// If the font takes more than 2 seconds we start anyway.
const fontLoaded = document.fonts.load('300 1em "Fraunces"');
const timeout = new Promise((resolve) => setTimeout(resolve, 2000));

Promise.race([fontLoaded, timeout]).then(playIntro);
