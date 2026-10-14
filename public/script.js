const intro = document.getElementById("intro");
const introWord = document.getElementById("intro-word");

// anav #intro aqqyndaki class ny dengishtirjuv animatsijany iljerigje cibjerje
// CSS er bir fazanyng nje qadar korjulgjenini bjellgiljei
function setPhase(phase) {
  intro.className = `intro intro--${phase}`;
}

function playIntro() {
  // saifjeni kjenje achqanda ja da jangartqanda, o er zaman eng juqarydan bashlanmaly
  window.scrollTo(0, 0);

  // intro ojnaghan vaqytta saifjeni ashaghyjuqary chjekmjek
  document.body.style.overflow = "hidden";

  // 0.0s: Mehran javash-javash pajdo bola 
  setPhase("first");

  // 1.2s: qutu sjozning ustjunje taba syrysha
  setTimeout(() => setPhase("cover"), 1200);

  // 1.8s: qutu sjozning ustjungi koppkany ich kimsje kormjejcjegindej ony djenishdirjemiz
  setTimeout(() => {
    introWord.textContent = "Bayyüz";
    setPhase("reveal");
  }, 1800);

  // 3.2s: qara ekrang juqary taba syrysha va saifje animatsijalary bashlaj
  setTimeout(() => {
    setPhase("leave");
    document.body.classList.add("ready");
  }, 3200);

  // 4.0s: intro ekrandan chyqty, ony chyqaryp tashlangyz
  setTimeout(() => {
    intro.remove();
    document.body.style.overflow = "";
  }, 4000);
}

// bashlyq shriftini bjekljengiz, aks alda birinci sjoz zapas (fallback) shriftindje jylt-jylt etjer
// egjer shriftning jukljenmesi 2 sjenijedjen zijadje vaqyt alsa, biz bary bir bashlajmyz
const fontLoaded = document.fonts.load('300 1em "Fraunces"');
const timeout = new Promise((resolve) => setTimeout(resolve, 2000));

Promise.race([fontLoaded, timeout]).then(playIntro);
