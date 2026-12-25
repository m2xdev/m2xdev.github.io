// 1. Год в футере
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Переключатель темы
var toggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.textContent = "☀️";
}
toggle.addEventListener("click", function() {
  document.body.classList.toggle("dark");
  var isDark = document.body.classList.contains("dark");
  toggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 3. Загрузка проектов
var githubUsername = "m2xdev"; 
var projectsContainer = document.getElementById("projects-container");

if (projectsContainer) {
  fetch("https://api.github.com/users/" + githubUsername + "/repos?sort=updated")
    .then(function(response) { return response.json(); })
    .then(function(repos) {
      projectsContainer.innerHTML = ""; 
      var myRepos = repos.filter(function(repo) {
        return repo.name !== "m2xdev.github.io";
      });

      if (myRepos.length === 0) {
        projectsContainer.innerHTML = "<p>No public projects yet.</p>";
        return;
      }

      myRepos.forEach(function(repo) {
        var div = document.createElement("div");
        div.className = "project-item";
        var desc = repo.description || "No description";
        var lang = repo.language ? repo.language : "Code"; 
        
        div.innerHTML = "<h3>" + repo.name + "</h3>" +
                        "<div><span class='project-lang'>" + lang + "</span></div>" +
                        "<p>" + desc + "</p>" +
                        "<a href='" + repo.html_url + "' target='_blank'>View on GitHub →</a>";
        projectsContainer.appendChild(div);
      });
    })
    .catch(function(error) {
      projectsContainer.innerHTML = "<p style='color: red;'>Failed to load projects.</p>";
    });
}

// 4. Новогодний снег
var canvas = document.createElement('canvas');
canvas.id = 'snow-canvas';
document.body.prepend(canvas); 

var ctx = canvas.getContext('2d');
var width = canvas.width = window.innerWidth;
var height = canvas.height = window.innerHeight;

var particles = [];
for (var i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2 + 1,
    speed: Math.random() * 1 + 0.5,
    wind: Math.random() * 0.5 - 0.25
  });
}

function drawSnow() {
  if (typeof snowEnabled !== 'undefined' && !snowEnabled) {
    ctx.clearRect(0, 0, width, height);
    return;
  }
  ctx.clearRect(0, 0, width, height);
  
  if (document.body.classList.contains('dark')) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)"; 
  } else {
    ctx.fillStyle = "rgba(2, 132, 199, 0.8)";
  }
  
  ctx.beginPath();
  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];
    ctx.moveTo(p.x, p.y);
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, true);
    
    p.y += p.speed;
    p.x += p.wind;
    
    if (p.y > height) { p.y = 0; p.x = Math.random() * width; }
    if (p.x > width) { p.x = 0; }
    if (p.x < 0) { p.x = width; }
  }
  ctx.fill();
  requestAnimationFrame(drawSnow);
}
drawSnow();

window.addEventListener('resize', function() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// --- Печатная машинка ---
if (document.getElementById('typed-text')) {
  new Typed('#typed-text', {
    strings: ['cybersecurity specialist', 'web developer', 'just learning', 'pentester'],
    typeSpeed: 60,
    backSpeed: 30,
    backDelay: 2000,
    loop: true
  });
}

// 5. Словарь переводов (EN — база)
var translations = {
  en: {
    aboutTitle: "about me",
    aboutText: "Learning web development and cybersecurity",
    statusText: "status: building security tools & waiting for 2027",
    snowOn: "> snow: enabled",
    snowOff: "> snow: disabled",
    skillsTitle: "skills",
    projectsTitle: "My Projects",
    loadingProjects: "Loading projects...",
    contactTitle: "Contact me"
  },
  ru: {
    aboutTitle: "обо мне",
    aboutText: "Изучаю веб-разработку и кибербезопасность",
    statusText: "статус: пишу инструменты ИБ и жду 2027",
    snowOn: "> снег: включён",
    snowOff: "> снег: выключен",
    skillsTitle: "навыки",
    projectsTitle: "Мои проекты",
    loadingProjects: "Загрузка проектов...",
    contactTitle: "Связаться со мной"
  },
  kz: {
    aboutTitle: "мен туралы",
    aboutText: "Веб-әзірлеу және киберқауіпсіздікті үйренудемін",
    statusText: "мәртебе: қауіпсіздік құралдарын жасап, 2027-ні күтудемін",
    snowOn: "> қар: қосулы",
    snowOff: "> қар: өшірулі",
    skillsTitle: "дағдылар",
    projectsTitle: "Менің жобаларым",
    loadingProjects: "Жобалар жүктелуде...",
    contactTitle: "Байланыс"
  },
  zh: {
    aboutTitle: "关于我",
    aboutText: "正在学习 Web 开发和网络安全",
    statusText: "状态：构建安全工具，迎接 2027",
    snowOn: "> 下雪：已开启",
    snowOff: "> 下雪：已关闭",
    skillsTitle: "技能",
    projectsTitle: "我的项目",
    loadingProjects: "正在加载项目...",
    contactTitle: "联系我"
  }
};

// 6. Переключатель языка
var currentLang = localStorage.getItem("lang") || "en";
var langSelect = document.getElementById("lang-select");
if (langSelect) {
  langSelect.value = currentLang;
  langSelect.addEventListener("change", function() {
    currentLang = langSelect.value;
    localStorage.setItem("lang", currentLang);
    applyLanguage();
  });
}

// 7. Вкл/выкл снега по клику на строку в терминале
var snowEnabled = localStorage.getItem("snow") !== "off";
var snowToggleText = document.getElementById("snow-toggle-text");

function updateSnowUI() {
  var dict = translations[currentLang] || translations.en;
  if (snowToggleText) {
    snowToggleText.textContent = snowEnabled ? dict.snowOn : dict.snowOff;
  }
}

// 8. Таймер до 2027 года
var countdownEl = document.getElementById("countdown-text");
var countdownLabels = {
  en: { prefix: "> 2027_in: ", d: "d ", h: "h ", m: "m ", s: "s", done: "> happy 2027! 🎉" },
  ru: { prefix: "> до_2027: ", d: "д ", h: "ч ", m: "м ", s: "с", done: "> с 2027 годом! 🎉" },
  kz: { prefix: "> 2027_дейін: ", d: "к ", h: "сағ ", m: "м ", s: "с", done: "> 2027 құтты болсын! 🎉" },
  zh: { prefix: "> 距离2027: ", d: "天 ", h: "时 ", m: "分 ", s: "秒", done: "> 2027 新年快乐! 🎉" }
};

function updateCountdown() {
  if (!countdownEl) return;
  var now = new Date();
  var target = new Date("2027-01-01T00:00:00");
  var diff = target - now;
  var L = countdownLabels[currentLang] || countdownLabels.en;

  if (diff <= 0) {
    countdownEl.textContent = L.done;
    return;
  }

  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  var mins = Math.floor((diff / (1000 * 60)) % 60);
  var secs = Math.floor((diff / 1000) % 60);

  countdownEl.textContent = L.prefix + days + L.d + hours + L.h + mins + L.m + secs + L.s;
}

function applyLanguage() {
  var dict = translations[currentLang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    var key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  updateSnowUI();
  updateCountdown();
}

if (snowToggleText) {
  snowToggleText.addEventListener("click", function() {
    snowEnabled = !snowEnabled;
    localStorage.setItem("snow", snowEnabled ? "on" : "off");
    updateSnowUI();
    if (snowEnabled) {
      drawSnow();
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  });
}

applyLanguage();
setInterval(updateCountdown, 1000);
// 9. Кликабельная ёлка с салютом и поздравлением
var festiveTree = document.querySelector(".festive-tree");
var sparks = [];
var sparkColors = ["#38bdf8", "#0284c7", "#ffffff", "#facc15", "#7dd3fc"];
var treeMessages = {
  en: "> happy 2027! stay secure 🚀",
  ru: "> с наступающим 2027! 🛡️",
  kz: "> 2027 құтты болсын! ✨",
  zh: "> 2027 新年快乐! 🎉"
};

// Создаём отдельный слой для искр, чтобы салют работал даже если снег выключен
var sparkCanvas = document.createElement("canvas");
sparkCanvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:150;";
document.body.appendChild(sparkCanvas);
var sCtx = sparkCanvas.getContext("2d");

function resizeSparkCanvas() {
  sparkCanvas.width = window.innerWidth;
  sparkCanvas.height = window.innerHeight;
}
resizeSparkCanvas();
window.addEventListener("resize", resizeSparkCanvas);

function launchSparks(x, y) {
  for (var i = 0; i < 36; i++) {
    var angle = Math.random() * Math.PI * 2;
    var speed = Math.random() * 5 + 2;
    sparks.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      life: 1,
      size: Math.random() * 3 + 2,
      color: sparkColors[Math.floor(Math.random() * sparkColors.length)]
    });
  }
  if (sparks.length <= 36) animateSparks();
}

function animateSparks() {
  sCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
  for (var i = sparks.length - 1; i >= 0; i--) {
    var s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.12; // гравитация
    s.life -= 0.02;

    if (s.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    sCtx.globalAlpha = s.life;
    sCtx.fillStyle = s.color;
    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    sCtx.fill();
  }
  sCtx.globalAlpha = 1;
  if (sparks.length > 0) {
    requestAnimationFrame(animateSparks);
  }
}

var treeToast = document.createElement("div");
treeToast.className = "tree-toast";
document.body.appendChild(treeToast);
var toastTimer = null;

if (festiveTree) {
  festiveTree.addEventListener("click", function() {
    var rect = festiveTree.getBoundingClientRect();
    launchSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);

    treeToast.textContent = treeMessages[currentLang] || treeMessages.en;
    treeToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() {
      treeToast.classList.remove("show");
    }, 2500);
  });
}