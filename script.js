const characterAnimations = [
  {
    elementId: "characterFrame",
    frames: [
      "Animation1/Ata_1-removebg-preview.png",
      "Animation1/Ata_2-removebg-preview.png",
      "Animation1/Ata_3-removebg-preview.png",
      "Animation1/Ata_4-removebg-preview.png",
      "Animation1/Ata_5-removebg-preview.png",
    ],
  },
  {
    elementId: "characterFrameBerfin",
    frames: [
      "Animation2/Berfin_1.png",
      "Animation2/Berfin_2.png",
      "Animation2/Berfin_3.png",
      "Animation2/Berfin_4.png",
      "Animation2/Berfin_5.png",
      "Animation2/Berfin_6.png",
      "Animation2/Berfin_7.png",
      "Animation2/Berfin_8.png",
    ],
  },
  {
    elementId: "characterFrameAnimation3",
    frames: [
      "Animation3/Chibi_Arab_Academic_Male-removebg-preview.png",
      "Animation3/Chibi_Arab_Scroll_Holder-removebg-preview.png",
      "Animation3/Chibi_Scroll_Unrolls-removebg-preview.png",
      "Animation3/Chibi_Arabic_Scroll_Glow-removebg-preview.png",
      "Animation3/Chibi_Papyrus_Glow_Curiosity-removebg-preview.png",
      "Animation3/Chibi_Inspects_Papyrus_Fading_Glow-removebg-preview.png",
      "Animation3/Chibi_Scroll_Interest-removebg-preview.png",
      "Animation3/Chibi_Scroll_Closing-removebg-preview.png",
    ],
  },
  {
    elementId: "characterFrameAnimation4",
    frames: [
      "Animation4/Soner_1.png",
      "Animation4/Soner_2.png",
      "Animation4/Soner_3.png",
      "Animation4/Soner_4.png",
      "Animation4/Soner_5.png",
      "Animation4/Soner_6.png",
      "Animation4/Soner_7.png",
      "Animation4/Soner_8.png",
    ],
  },
  {
    elementId: "characterFrameAnimation5",
    frames: [
      "Animation5/Selin1.png",
      "Animation5/Selin2.png",
      "Animation5/Selin3.png",
      "Animation5/Selin4.png",
      "Animation5/Selin5.png",
      "Animation5/Selin6.png",
      "Animation5/Selin7.png",
      "Animation5/Selin8.png",
    ],
  },
  {
    elementId: "characterFrameAnimation6",
    frames: [
      "Animation6/Selin1.png",
      "Animation6/Selin2.png",
      "Animation6/Selin3.png",
      "Animation6/Selin4.png",
      "Animation6/Selin5.png",
      "Animation6/Selin6.png",
    ],
  },
  {
    elementId: "characterFrameAnimation7",
    frames: [
      "Animation7/Cenk1.png",
      "Animation7/Cenk2.png",
      "Animation7/Cenk3.png",
      "Animation7/Cenk4.png",
      "Animation7/Cenk5.png",
    ],
  },
  {
    elementId: "characterFrameAnimation8",
    frames: [
      "Animation8/Tunahan1.png",
      "Animation8/Tunahan2.png",
      "Animation8/Tunahan3.png",
      "Animation8/Tunahan4.png",
      "Animation8/Tunahan5.png",
      "Animation8/Tunahan6.png",
      "Animation8/Tunahan7.png",
      "Animation8/Tunahan8.png",
      "Animation8/Tunahan9.png",
      "Animation8/Tunahan10.png",
      "Animation8/Tunahan11.png",
      "Animation8/Tunahan12.png",
    ],
  },
  {
    elementId: "characterFrameAnimation9",
    frames: [
      "Animation9/Sura1.png",
      "Animation9/Sura2.png",
      "Animation9/Sura3.png",
      "Animation9/Sura4.png",
      "Animation9/Sura5.png",
      "Animation9/Sura6.png",
      "Animation9/Sura7.png",
      "Animation9/Sura8.png",
      "Animation9/Sura9.png",
      "Animation9/Sura10.png",
      "Animation9/Sura11.png",
    ],
  },
  {
    elementId: "characterFrameAnimation10",
    frames: [
      "Animation10/Ada1.png",
      "Animation10/Ada2.png",
      "Animation10/Ada3.png",
      "Animation10/Ada4.png",
      "Animation10/Ada5.png",
      "Animation10/Ada6.png",
      "Animation10/Ada7.png",
      "Animation10/Ada8.png",
      "Animation10/Ada9.png",
      "Animation10/Ada10.png",
      "Animation10/Ada11.png",
      "Animation10/Ada12.png",
    ],
  },
  {
    elementId: "characterFrameAnimation11",
    frames: [
      "Animation11/Toprak1.png",
      "Animation11/Toprak2.png",
      "Animation11/Toprak3.png",
      "Animation11/Toprak4.png",
      "Animation11/Toprak5.png",
      "Animation11/Toprak6.png",
      "Animation11/Toprak7.png",
      "Animation11/Toprak8.png",
      "Animation11/Toprak9.png",
      "Animation11/Toprak10.png",
      "Animation11/Toprak11.png",
    ],
  },
  {
    elementId: "characterFrameAnimation12",
    frames: [
      "Animation12/Isil1.png",
      "Animation12/Isil2.png",
      "Animation12/Isil3.png",
      "Animation12/Isil4.png",
      "Animation12/Isil5.png",
      "Animation12/Isil6.png",
      "Animation12/Isil7.png",
      "Animation12/Isil8.png",
      "Animation12/Isil9.png",
      "Animation12/Isil10.png",
      "Animation12/Isil11.png",
    ],
  },
];

function preloadFrames(frames) {
  frames.forEach((path) => {
    const img = new Image();
    img.decoding = "async";
    img.src = path;
  });
}

function setupAnimation({ elementId, frames }) {
  const portrait = document.getElementById(elementId);
  if (!portrait) return;

  preloadFrames(frames);

  let frameIndex = 0;
  let animationTimer = null;

  const startAnimation = () => {
    if (animationTimer) return;
    animationTimer = setInterval(() => {
      frameIndex = (frameIndex + 1) % frames.length;
      portrait.src = frames[frameIndex];
    }, 160);
  };

  const stopAnimation = () => {
    if (!animationTimer) return;
    clearInterval(animationTimer);
    animationTimer = null;
    frameIndex = 0;
    portrait.src = frames[frameIndex];
  };

  portrait.src = frames[0];

  ["mouseenter", "focus"].forEach((eventName) => {
    portrait.addEventListener(eventName, startAnimation);
  });

  ["mouseleave", "blur"].forEach((eventName) => {
    portrait.addEventListener(eventName, stopAnimation);
  });
}

function initCharacterAnimations() {
  characterAnimations.forEach(setupAnimation);
}

function initNavigation() {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  const updateNavState = () => {
    if (!nav) return;
    if (window.scrollY > 16) {
      nav.classList.add("site-nav--scrolled");
    } else {
      nav.classList.remove("site-nav--scrolled");
    }
  };

  window.addEventListener("scroll", updateNavState, { passive: true });
  updateNavState();

  if (toggle && links) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("nav__links--open");
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;
      toggle.setAttribute("aria-expanded", String(nextState));
      links.classList.toggle("nav__links--open", nextState);
    });

    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }
}

function initSparkles() {
  const sparkleFields = document.querySelectorAll("[data-sparkles]");

  sparkleFields.forEach((field) => {
    const fragment = document.createDocumentFragment();
    const count = 28;

    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 6}s`;
      dot.style.animationDuration = `${5 + Math.random() * 6}s`;
      fragment.appendChild(dot);
    }

    field.appendChild(fragment);
  });
}

function initMessageForm() {
  const chips = document.querySelectorAll(".template-chip");
  const messageField = document.getElementById("contactMessage");
  const form = document.getElementById("contactForm");
  const feedback = document.querySelector("[data-contact-feedback]");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!messageField) return;
      const template = chip.getAttribute("data-template") || "";
      messageField.value = template;
      messageField.focus();
      const length = messageField.value.length;
      messageField.setSelectionRange(length, length);
    });
  });

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!feedback) return;
      const submitButton = form.querySelector("button[type='submit']");
      submitButton?.setAttribute("disabled", "true");
      feedback.textContent = "Mesajın gönderiliyor...";

      const formData = new FormData(form);
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        if (response.ok) {
          feedback.textContent = "Mesajın gönderildi! Gelen kutunu kontrol etmeyi unutma.";
          form.reset();
        } else {
          feedback.textContent = data?.message || "Gönderim yapılamadı. Lütfen tekrar dene.";
        }
      } catch (error) {
        feedback.textContent = "Gönderim sırasında bir hata oluştu. İnternet bağlantını kontrol et.";
      } finally {
        submitButton?.removeAttribute("disabled");
      }
    });
  }
}

function initWishmakerExperience() {
  const stage = document.querySelector("[data-cake-experience]");
  const cakeMount = document.getElementById("cake-canvas");
  if (!stage || !cakeMount || typeof THREE === "undefined") return;

  const instructions = document.getElementById("instructions");
  const scrollInstruction = document.getElementById("scroll-instruction");
  const letterPrimary = document.getElementById("letter-primary");
  const letterSecondary = document.getElementById("letter-secondary");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const birthdayAudio = document.getElementById("birthday-audio");

  const setInstructionMessage = (message) => {
    if (!instructions) return;
    instructions.innerHTML = message;
  };

  const hideScrollInstruction = () => {
    if (!scrollInstruction) return;
    scrollInstruction.style.display = "none";
  };

  const showScrollInstruction = () => {
    if (!scrollInstruction) return;
    scrollInstruction.style.display = "block";
  };

  hideScrollInstruction();

  const scene = new THREE.Scene();
  const getDimensions = () => ({
    width: cakeMount.clientWidth || stage.clientWidth,
    height: cakeMount.clientHeight || stage.clientHeight,
  });

  const initialSize = getDimensions();
  const camera = new THREE.PerspectiveCamera(75, initialSize.width / initialSize.height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(initialSize.width, initialSize.height);
  cakeMount.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(10, 10, 10);
  scene.add(directionalLight);

  const cakeGroup = new THREE.Group();
  const flames = [];
  const candleLights = [];

  const bottomLayer = new THREE.CylinderGeometry(5, 5, 2, 32);
  const bottomMaterial = new THREE.MeshPhongMaterial({ color: 0xffb6c1 });
  const bottomCake = new THREE.Mesh(bottomLayer, bottomMaterial);
  cakeGroup.add(bottomCake);

  const middleLayer = new THREE.CylinderGeometry(4, 4, 2, 32);
  const middleMaterial = new THREE.MeshPhongMaterial({ color: 0xffc0cb });
  const middleCake = new THREE.Mesh(middleLayer, middleMaterial);
  middleCake.position.y = 2;
  cakeGroup.add(middleCake);

  const topLayer = new THREE.CylinderGeometry(3, 3, 2, 32);
  const topMaterial = new THREE.MeshPhongMaterial({ color: 0xffcccb });
  const topCake = new THREE.Mesh(topLayer, topMaterial);
  topCake.position.y = 4;
  cakeGroup.add(topCake);

  const addFrosting = () => {
    const createRing = (count, radius, height, size) => {
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const frostingGeometry = new THREE.SphereGeometry(size, 8, 8);
        const frostingMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });
        const frosting = new THREE.Mesh(frostingGeometry, frostingMaterial);
        frosting.position.set(x, height, z);
        cakeGroup.add(frosting);
      }
    };

    createRing(12, 5, 0.8, 0.5);
    createRing(10, 4, 2.8, 0.4);
    createRing(8, 3, 4.8, 0.3);
  };

  const addCandles = () => {
    const positions = [
      { x: 0, y: 5.5, z: 0 },
      { x: 1.5, y: 5.5, z: 0 },
      { x: -1.5, y: 5.5, z: 0 },
      { x: 0, y: 5.5, z: 1.5 },
      { x: 0, y: 5.5, z: -1.5 },
    ];

    positions.forEach((pos) => {
      const candleGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 16);
      const candleMaterial = new THREE.MeshPhongMaterial({ color: 0xf5deb3 });
      const candle = new THREE.Mesh(candleGeometry, candleMaterial);
      candle.position.set(pos.x, pos.y, pos.z);
      cakeGroup.add(candle);

      const candleLight = new THREE.PointLight(0xffcc00, 1, 3);
      candleLight.position.set(pos.x, pos.y + 0.7, pos.z);
      cakeGroup.add(candleLight);
      candleLights.push(candleLight);

      const flameGeometry = new THREE.ConeGeometry(0.15, 0.4, 16);
      const flameMaterial = new THREE.MeshPhongMaterial({
        color: 0xff9900,
        emissive: 0xff6600,
        transparent: true,
        opacity: 0.9,
      });
      const flame = new THREE.Mesh(flameGeometry, flameMaterial);
      flame.position.set(pos.x, pos.y + 0.7, pos.z);
      flame.userData = { offset: Math.random() * 1000 };
      cakeGroup.add(flame);
      flames.push(flame);
    });
  };

  addFrosting();
  addCandles();
  scene.add(cakeGroup);

  camera.position.z = 15;
  camera.position.y = 5;

  const state = {
    candlesOut: false,
    spinCake: false,
    clickCount: 0,
    primaryVisible: false,
    secondaryVisible: false,
  };

  const animate = () => {
    requestAnimationFrame(animate);
    flames.forEach((flame) => {
      if (!state.candlesOut) {
        const time = Date.now() * 0.004 + flame.userData.offset;
        flame.rotation.y += 0.05;
        flame.position.y = 6.2 + Math.sin(time) * 0.1;
      }
    });

    if (state.spinCake) {
      cakeGroup.rotation.y += 0.01;
    }

    renderer.render(scene, camera);
  };

  animate();

  const extinguishCandles = () => {
    if (state.candlesOut) return;
    state.candlesOut = true;
    state.spinCake = true;
    stage.classList.add("cake-experience--candles-out");
    setInstructionMessage("Mektubu açığa çıkarmak için tıkla");
    hideScrollInstruction();
    flames.forEach((flame) => {
      flame.visible = false;
    });
    candleLights.forEach((light) => {
      light.intensity = 0;
    });
    if (confettiCanvas) {
      confettiCanvas.style.display = "block";
      createConfetti(confettiCanvas);
    }
    if (birthdayAudio) {
      birthdayAudio.currentTime = 0;
      birthdayAudio.play().catch(() => {});
    }
  };

  const showPrimaryLetter = () => {
    if (state.primaryVisible) return;
    state.primaryVisible = true;
    stage.classList.add("cake-experience--letter-primary-open");
    letterPrimary?.setAttribute("aria-hidden", "false");
    setInstructionMessage("Şiiri açığa çıkarmak için tıkla");
    hideScrollInstruction();
  };

  const showSecondaryLetter = () => {
    if (state.secondaryVisible) return;
    state.secondaryVisible = true;
    stage.classList.add("cake-experience--letter-secondary-open");
    letterSecondary?.setAttribute("aria-hidden", "false");
    setInstructionMessage("Okumak için aşağı kaydır");
    showScrollInstruction();
  };

  const handleCakeClick = () => {
    state.clickCount += 1;
    if (state.clickCount === 1) {
      extinguishCandles();
      return;
    }

    if (state.clickCount === 2) {
      showPrimaryLetter();
      return;
    }

    if (state.clickCount === 3) {
      showSecondaryLetter();
    }
  };

  const createConfetti = (canvas) => {
    const ctx = canvas.getContext("2d");
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
    const confettiCount = 200;
    const colors = ["#ff4081", "#ff9e80", "#ffff8d", "#b9f6ca", "#80d8ff", "#8c9eff", "#ea80fc"];
    const pieces = Array.from({ length: confettiCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 2 - canvas.height,
      size: Math.random() * 5 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let stillActive = false;
      pieces.forEach((piece) => {
        if (piece.y < canvas.height) {
          stillActive = true;
          ctx.save();
          ctx.translate(piece.x, piece.y);
          ctx.rotate((piece.rotation * Math.PI) / 180);
          ctx.fillStyle = piece.color;
          ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
          ctx.restore();
          piece.y += piece.speed;
          piece.rotation += piece.rotationSpeed;
        }
      });
      if (stillActive) {
        requestAnimationFrame(draw);
      } else {
        canvas.style.display = "none";
      }
    };

    draw();
  };

  const handleResize = () => {
    const { width, height } = getDimensions();
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  window.addEventListener("resize", handleResize);
  cakeMount.addEventListener("click", handleCakeClick);
  cakeMount.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCakeClick();
    }
  });
}

function initSplashScreen() {
  const splash = document.querySelector("[data-splash]");
  const body = document.body;

  if (!splash) {
    body.classList.remove("not-loaded");
    return;
  }

  const MIN_DISPLAY_MS = 8000;
  let isHidden = false;

  const hideSplash = () => {
    if (isHidden) return;
    isHidden = true;
    splash.classList.add("splash--hidden");
    body.classList.remove("not-loaded");
    setTimeout(() => splash.remove(), 900);
  };

  window.addEventListener("load", () => {
    setTimeout(hideSplash, MIN_DISPLAY_MS);
  });

  setTimeout(hideSplash, 8000);
}

function initPage() {
  initSplashScreen();
  initNavigation();
  initSparkles();
  initCharacterAnimations();
  initMessageForm();
  initWishmakerExperience();
}

document.addEventListener("DOMContentLoaded", initPage);

