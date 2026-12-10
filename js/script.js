const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// ===== STORY SLIDE NAVIGATION =====
const slides = $$(".story-slide");
const slideNames = [
  "A little beginning",
  "A wish for you",
  "A letter from Rifqi",
  "Our tiny memory book",
  "A little birthday game",
  "Find the matching pairs",
  "Catch the good things",
  "A real gift is waiting",
  "Keep blooming, Nadine"
];
let currentSlide = 0;
let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;
let transitionLock = false;

function showSlide(index, direction = 1) {
  if (transitionLock || index < 0 || index >= slides.length || index === currentSlide) return;
  transitionLock = true;
  const previous = slides[currentSlide];
  const next = slides[index];

  previous.classList.remove("is-active");
  previous.classList.toggle("is-before", direction < 0);
  next.classList.remove("is-before");
  next.classList.add("is-active");
  currentSlide = index;

  $("#slideCounter").textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  $("#slideName").textContent = slideNames[index] || "A birthday memory";
  $("#progressFill").style.width = `${((index + 1) / slides.length) * 100}%`;
  $("#prevSlide").disabled = index === 0;
  $("#nextSlide").textContent = index === slides.length - 1 ? "↻" : "→";
  $("#nextSlide").setAttribute("aria-label", index === slides.length - 1 ? "Kembali ke awal" : "Halaman berikutnya");
  history.replaceState(null, "", `#${next.id}`);

  window.setTimeout(() => {
    previous.classList.remove("is-before");
    transitionLock = false;
  }, 600);
}

$("#heroNext").addEventListener("click", () => showSlide(1, 1));
$("#prevSlide").addEventListener("click", () => showSlide(currentSlide - 1, -1));
$("#nextSlide").addEventListener("click", () => {
  if (currentSlide === slides.length - 1) showSlide(0, -1);
  else showSlide(currentSlide + 1, 1);
});

// Touch/swipe navigation, while allowing vertical scrolling inside a slide.
document.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1) return;
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
}, { passive: true });

document.addEventListener("touchend", (event) => {
  if (!event.changedTouches.length || $("#lightbox").hidden === false) return;
  touchEndX = event.changedTouches[0].clientX;
  touchEndY = event.changedTouches[0].clientY;
  const dx = touchEndX - touchStartX;
  const dy = touchEndY - touchStartY;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    showSlide(currentSlide + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }
}, { passive: true });

// Keyboard navigation for desktop preview.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown") showSlide(currentSlide + 1, 1);
  if (event.key === "ArrowLeft" || event.key === "PageUp") showSlide(currentSlide - 1, -1);
});
showSlide(0);
$("#slideCounter").textContent = `01 / ${String(slides.length).padStart(2, "0")}`;
$("#slideName").textContent = slideNames[0];
$("#progressFill").style.width = `${100 / slides.length}%`;
$("#prevSlide").disabled = true;

// ===== SECRET LETTER =====
$("#openLetter").addEventListener("click", () => {
  $("#letterCard").hidden = false;
  $("#letterCard").scrollIntoView({ behavior: "smooth", block: "center" });
  $("#openLetter").classList.add("opened");
});
$("#closeLetter").addEventListener("click", () => {
  $("#letterCard").hidden = true;
});

// ===== PHOTO LIGHTBOX =====
$$(".memory-card[data-photo]").forEach((card) => {
  card.addEventListener("click", () => {
    $("#lightboxImage").src = card.dataset.photo;
    $("#lightboxCaption").textContent = card.dataset.caption || "";
    $("#lightbox").hidden = false;
  });
});
function closeLightbox() {
  $("#lightbox").hidden = true;
  $("#lightboxImage").src = "";
}
$("#lightboxClose").addEventListener("click", closeLightbox);
$("#lightbox").addEventListener("click", (event) => {
  if (event.target.id === "lightbox") closeLightbox();
});

// ===== BACKGROUND MUSIC: WELCOME BUTTON + LOOP =====
const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const musicWelcome = $("#musicWelcome");
const startMusicWelcome = $("#startMusicWelcome");
let musicOn = false;
let musicWasManuallyPaused = false;

function updateMusicButton() {
  musicBtn.innerHTML = musicOn ? "♫ <span>Pause</span>" : "♫ <span>Music</span>";
  musicBtn.setAttribute("aria-label", musicOn ? "Jeda musik" : "Putar musik");
}

async function startBackgroundMusic() {
  try {
    await music.play();
    musicOn = true;
    musicWasManuallyPaused = false;
    updateMusicButton();
    musicWelcome.classList.add("is-closing");
    window.setTimeout(() => { musicWelcome.hidden = true; }, 350);
  } catch (error) {
    // Jika browser gagal memutar audio, pemberitahuan tetap tampil agar bisa dicoba lagi.
    startMusicWelcome.innerHTML = "Coba Putar Musik Lagi <span>↻</span>";
  }
}

// Pengunjung menekan tombol pembuka terlebih dahulu agar musik diizinkan browser.
startMusicWelcome.addEventListener("click", startBackgroundMusic);

musicBtn.addEventListener("click", async () => {
  if (!musicOn) {
    musicWasManuallyPaused = false;
    try {
      await music.play();
      musicOn = true;
      updateMusicButton();
    } catch {
      musicWelcome.hidden = false;
      musicWelcome.classList.remove("is-closing");
    }
  } else {
    music.pause();
    musicOn = false;
    musicWasManuallyPaused = true;
    updateMusicButton();
  }
});

music.addEventListener("play", () => { musicOn = true; updateMusicButton(); });
music.addEventListener("pause", () => { musicOn = false; updateMusicButton(); });

// ===== FIVE-STAR BIRTHDAY MINI GAME =====
let score = 0;
const star = $(".star");
function updateGame() {
  $("#score").textContent = `${score} / 5`;
  if (score >= 5) {
    $("#surprise").hidden = false;
    $("#gameHint").textContent = "Kamu berhasil mengumpulkan semuanya! ♡";
    star.hidden = true;
  } else {
    $("#surprise").hidden = true;
    $("#gameHint").textContent = score
      ? "Yeay, satu lagi terkumpul! Cari bintang berikutnya ✨"
      : "Klik bintangnya untuk mulai bermain ✨";
    star.hidden = false;
  }
}
star.addEventListener("click", () => {
  score = Math.min(5, score + 1);
  updateGame();
  if (score < 5) {
    star.style.transform = `translate(${Math.round(Math.random() * 90 - 45)}px, ${Math.round(Math.random() * 24 - 12)}px)`;
  }
});
$("#resetGame").addEventListener("click", () => {
  score = 0;
  star.style.transform = "";
  updateGame();
});
updateGame();


// ===== 3D GIFT INTERACTION =====
$("#gift3d").addEventListener("click", () => {
  const gift = $("#gift3d");
  gift.classList.toggle("is-open");
  gift.setAttribute("aria-label", gift.classList.contains("is-open")
    ? "Hadiah terbuka! Sentuh lagi untuk menutup"
    : "Sentuh hadiah 3D untuk kejutan");
  if (gift.classList.contains("is-open")) {
    $("#swipeHint").textContent = "Ada banyak kejutan menunggumu ♡";
    window.setTimeout(() => {
      $("#swipeHint").innerHTML = 'Geser untuk melanjutkan <span>↑</span>';
    }, 2200);
  }
});

// ===== 3D MEMORY MATCH GAME =====
const memoryBoard = $("#memoryBoard");
const memoryTiles = [...memoryBoard.querySelectorAll(".memory-tile")];
let flippedTiles = [];
let matchedPairs = 0;
let lockBoard = false;
let mismatchTimer = null;

function shuffleMemoryCards() {
  const pairs = ["flower", "star", "heart", "flower", "star", "heart"];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  memoryTiles.forEach((tile, index) => {
    tile.dataset.pair = pairs[index];
    tile.classList.remove("is-flipped", "is-matched");
    tile.disabled = false;
  });
  flippedTiles = [];
  matchedPairs = 0;
  lockBoard = false;
  $("#matchScore").textContent = "0 / 3";
  $("#matchStatus").textContent = "Pairs found";
  $("#memoryHint").textContent = "Pilih dua kartu untuk memulai permainan.";
  $("#memoryWin").hidden = true;
  if (mismatchTimer) window.clearTimeout(mismatchTimer);
}

memoryTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    if (lockBoard || tile.classList.contains("is-flipped") || tile.classList.contains("is-matched")) return;
    tile.classList.add("is-flipped");
    flippedTiles.push(tile);
    $("#memoryHint").textContent = flippedTiles.length === 1
      ? "Sekarang pilih satu kartu lagi..."
      : "Hmm, apakah gambarnya sama?";

    if (flippedTiles.length === 2) {
      const [first, second] = flippedTiles;
      if (first.dataset.pair === second.dataset.pair) {
        first.classList.add("is-matched");
        second.classList.add("is-matched");
        first.disabled = true;
        second.disabled = true;
        matchedPairs++;
        $("#matchScore").textContent = `${matchedPairs} / 3`;
        flippedTiles = [];
        $("#memoryHint").textContent = "Yeay! Kamu menemukan satu pasangan. ♡";
        if (matchedPairs === 3) {
          $("#memoryHint").textContent = "Semua pasangan berhasil ditemukan!";
          $("#memoryWin").hidden = false;
        }
      } else {
        lockBoard = true;
        $("#memoryHint").textContent = "Belum cocok, coba ingat posisinya ya!";
        mismatchTimer = window.setTimeout(() => {
          first.classList.remove("is-flipped");
          second.classList.remove("is-flipped");
          flippedTiles = [];
          lockBoard = false;
          $("#memoryHint").textContent = "Coba lagi, Nadine. Kamu pasti bisa!";
        }, 850);
      }
    }
  });
});
$("#resetMemory").addEventListener("click", shuffleMemoryCards);
shuffleMemoryCards();


// ===== CATCH THE LOVE ARCADE GAME =====
let catchCount = 0;
const catchTargets = [...document.querySelectorAll(".catch-target")];
function updateCatchGame() {
  $("#catchScore").textContent = `${catchCount} / 10`;
  $("#catchWin").hidden = catchCount < 10;
  $("#catchHint").textContent = catchCount >= 10
    ? "Semua kebaikan berhasil kamu kumpulkan! ♡"
    : "Bagus! Terus kumpulkan hati dan bintangnya ✨";
  catchTargets.forEach((target) => {
    target.hidden = catchCount >= 10;
    if (catchCount < 10) {
      target.style.left = `${8 + Math.random() * 72}%`;
      target.style.top = `${8 + Math.random() * 68}%`;
    }
  });
}
catchTargets.forEach((target) => target.addEventListener("click", () => {
  if (catchCount >= 10) return;
  catchCount++;
  updateCatchGame();
}));
$("#resetCatch").addEventListener("click", () => {
  catchCount = 0;
  updateCatchGame();
});
updateCatchGame();

// ===== LOCATION-GATED REAL-LIFE GIFT =====
// Approximate Bandung city/metro check. Browser asks the visitor for location permission.
// Coordinates are checked in memory only; nothing is stored or transmitted.
const BANDUNG_CENTER = { lat: -6.9175, lon: 107.6191 };
const BANDUNG_RADIUS_KM = 35;
function distanceKm(a, b) {
  const rad = (v) => v * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const x = Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}
function showGiftLocked(message) {
  $("#giftLockMessage").hidden = false;
  $("#giftUnlockedMessage").hidden = true;
  $("#giftLockMessage").querySelector("p").textContent = message;
  $("#realGiftBox").classList.remove("is-open");
}
function unlockRealGift() {
  $("#giftLockMessage").hidden = true;
  $("#giftUnlockedMessage").hidden = false;
  $("#realGiftBox").classList.add("is-open");
  $("#checkBandung").textContent = "Hadiah sudah terbuka ♡";
  $("#checkBandung").disabled = true;
}
$("#checkBandung").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    showGiftLocked("Browser ini belum mendukung pengecekan lokasi. Coba buka website melalui browser HP yang mendukung lokasi.");
    return;
  }
  $("#checkBandung").disabled = true;
  $("#checkBandung").textContent = "Sedang memeriksa lokasi...";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const here = { lat: position.coords.latitude, lon: position.coords.longitude };
      if (distanceKm(here, BANDUNG_CENTER) <= BANDUNG_RADIUS_KM) {
        unlockRealGift();
      } else {
        showGiftLocked("Sepertinya kamu belum sampai di area Bandung. Hadiah aslinya masih menunggumu. Nanti coba lagi setelah tiba, ya! ♡");
        $("#checkBandung").disabled = false;
        $("#checkBandung").textContent = "Coba periksa lagi";
      }
    },
    (error) => {
      let message = "Lokasi belum bisa diperiksa. Pastikan izin lokasi browser diaktifkan, lalu coba lagi.";
      if (error.code === error.PERMISSION_DENIED) message = "Izin lokasi belum diberikan. Aktifkan izin lokasi untuk website ini agar hadiah bisa diperiksa.";
      showGiftLocked(message);
      $("#checkBandung").disabled = false;
      $("#checkBandung").textContent = "Coba periksa lagi";
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
  );
});
$("#realGiftBox").addEventListener("click", () => {
  if ($("#giftUnlockedMessage").hidden) {
    $("#giftLockMessage").querySelector("p").textContent = "Kotak ini masih terkunci. Hadiah aslinya baru terbuka saat kamu sudah berada di Bandung. ♡";
    $("#realGiftBox").classList.remove("is-open");
  } else {
    $("#realGiftBox").classList.toggle("is-open");
  }
});
