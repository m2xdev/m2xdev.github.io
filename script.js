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

// 3. Загрузка проектов с GitHub + бейджи defense / lab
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

        var badge = "";
        if (repo.name.indexOf("lab") !== -1) {
          badge = "<span class='project-status lab'>lab</span>";
        } else if (/(shield|scanner|auditor|query)/i.test(repo.name)) {
          badge = "<span class='project-status defense'>defense</span>";
        }

        div.innerHTML = "<div class='project-head'><h3>" + repo.name + "</h3>" + badge + "</div>" +
                        "<div><span class='project-lang'>" + lang + "</span></div>" +
                        "<p>" + desc + "</p>" +
                        "<a href='" + repo.html_url + "' target='_blank'>View on GitHub →</a>";
        projectsContainer.appendChild(div);
      });
    })
    .catch(function() {
      projectsContainer.innerHTML = "<p style='color: #ff5c5c;'>Failed to load projects.</p>";
    });
}

// 4. Новогодний снег
var canvas = document.createElement("canvas");
canvas.id = "snow-canvas";
document.body.prepend(canvas);

var ctx = canvas.getContext("2d");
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
  if (typeof snowEnabled !== "undefined" && !snowEnabled) {
    ctx.clearRect(0, 0, width, height);
    return;
  }
  ctx.clearRect(0, 0, width, height);

  if (document.body.classList.contains("dark")) {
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

window.addEventListener("resize", function() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Печатная машинка
if (document.getElementById("typed-text")) {
  new Typed("#typed-text", {
    strings: ["cybersecurity specialist", "web developer", "just learning", "pentester"],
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
    contactTitle: "Contact me",
    xssDesc: "Checks input using xss-shield principles: dangerous HTML tags and event handlers are blocked.",
    sqliDesc: "Simulates a parameterized query (query-sql): SQL injections are rejected before hitting the database.",
    csrfDesc: "Double Submit Cookie simulation (csrf-shield). Try submitting with valid-token and without it.",
    rlDesc: "Rate limiting simulation (rate-limit-shield): max 5 requests per 10 seconds.",
    checkBtn: "Check",
    sendFormBtn: "Submit form",
    sendReqBtn: "Send request",
    waitInput: "> Waiting for input...",
    waitSubmit: "> Waiting for submit..."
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
    contactTitle: "Связаться со мной",
    xssDesc: "Проверяет ввод по принципам xss-shield: опасные HTML-теги и обработчики событий блокируются.",
    sqliDesc: "Имитация параметризованного запроса (query-sql): SQL-инъекции отклоняются до обращения к БД.",
    csrfDesc: "Симуляция Double Submit Cookie (csrf-shield). Попробуй отправить с valid-token и без него.",
    rlDesc: "Лимит частоты запросов (rate-limit-shield): максимум 5 запросов за 10 секунд.",
    checkBtn: "Проверить",
    sendFormBtn: "Отправить форму",
    sendReqBtn: "Отправить запрос",
    waitInput: "> Ожидание ввода...",
    waitSubmit: "> Ожидание отправки..."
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
    contactTitle: "Байланыс",
    xssDesc: "xss-shield қағидаты бойынша енгізуді тексереді: қауіпті HTML тегтері бұғатталады.",
    sqliDesc: "Параметрленген сұрауды (query-sql) модельдеу: SQL-инъекциялар базаға дейін қабылданбайды.",
    csrfDesc: "Double Submit Cookie (csrf-shield) модельдеуі. valid-token бар және жоқ күйде тексер.",
    rlDesc: "Сұраныстар жиілігін шектеу (rate-limit-shield): 10 секундта максимум 5 сұраныс.",
    checkBtn: "Тексеру",
    sendFormBtn: "Форманы жіберу",
    sendReqBtn: "Сұраныс жіберу",
    waitInput: "> Енгізуді күту...",
    waitSubmit: "> Жіберуді күту..."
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
    contactTitle: "联系我",
    xssDesc: "按 xss-shield 原理检查输入：拦截危险 HTML 标签与事件处理器。",
    sqliDesc: "模拟参数化查询（query-sql）：在访问数据库前拦截 SQL 注入。",
    csrfDesc: "Double Submit Cookie（csrf-shield）模拟：分别尝试填写 valid-token 与留空提交。",
    rlDesc: "限流模拟（rate-limit-shield）：10 秒内最多 5 次请求。",
    checkBtn: "检查",
    sendFormBtn: "提交表单",
    sendReqBtn: "发送请求",
    waitInput: "> 等待输入...",
    waitSubmit: "> 等待提交..."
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
    s.vy += 0.12;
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

// 10. Security Demo (XSS, SQLi, CSRF, Rate Limiting)
document.querySelectorAll(".demo-tab").forEach(function(tab) {
  tab.addEventListener("click", function() {
    document.querySelectorAll(".demo-tab").forEach(function(t) { t.classList.remove("active"); });
    document.querySelectorAll(".demo-panel").forEach(function(p) { p.classList.remove("active"); });
    tab.classList.add("active");
    var target = document.getElementById(tab.getAttribute("data-target"));
    if (target) target.classList.add("active");
  });
});

function demoLog(consoleId, tag, cls, msg) {
  var el = document.getElementById(consoleId);
  if (!el) return;
  var ph = el.querySelector(".placeholder");
  if (ph) ph.remove();
  var line = document.createElement("div");
  line.className = "log-line " + cls;
  line.innerHTML = "<span class='tag'>[" + tag + "]</span> " + msg;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
}

var formXss = document.getElementById("formXss");
if (formXss) {
  var xssPatterns = [/<script/i, /<iframe/i, /<img[^>]+onerror/i, /on\w+\s*=/i, /javascript:/i, /<svg[^>]*onload/i, /<\/?[a-z]+/i];
  formXss.addEventListener("submit", function(e) {
    e.preventDefault();
    var val = document.getElementById("inputXss").value.trim();
    if (!val) return demoLog("consoleXss", "WARN", "warn", "Empty input.");
    var bad = xssPatterns.some(function(re) { return re.test(val); });
    if (bad) demoLog("consoleXss", "BLOCKED", "blocked", "Dangerous HTML/JS detected. xss-shield sanitized input.");
    else demoLog("consoleXss", "OK", "ok", "Input is safe — rendered as plain text.");
  });
}

var formSqli = document.getElementById("formSqli");
if (formSqli) {
  var sqliPatterns = [/'\s*or\s*'?1'?\s*=\s*'?1/i, /--/, /;\s*drop\s+table/i, /union\s+select/i, /'\s*or\s*1\s*=\s*1/i, /xp_cmdshell/i];
  formSqli.addEventListener("submit", function(e) {
    e.preventDefault();
    var val = document.getElementById("inputSqli").value.trim();
    if (!val) return demoLog("consoleSqli", "WARN", "warn", "Empty input.");
    var bad = sqliPatterns.some(function(re) { return re.test(val); });
    if (bad) demoLog("consoleSqli", "BLOCKED", "blocked", "SQL injection detected. Request rejected before DB query.");
    else demoLog("consoleSqli", "OK", "ok", "Safely passed as a prepared statement parameter.");
  });
}

var formCsrf = document.getElementById("formCsrf");
if (formCsrf) {
  formCsrf.addEventListener("submit", function(e) {
    e.preventDefault();
    var token = document.getElementById("tokenCsrf").value.trim();
    if (token === "valid-token") demoLog("consoleCsrf", "OK", "ok", "Token matches cookie (Double Submit Cookie). Accepted.");
    else demoLog("consoleCsrf", "BLOCKED", "blocked", "Missing or invalid token. csrf-shield rejected request.");
  });
}

var formRl = document.getElementById("formRl");
var rlVisual = document.getElementById("rlVisual");
if (formRl && rlVisual) {
  var RL_LIMIT = 5, RL_WINDOW = 10000, rlTimes = [], rlLast = -1;
  function rlCount() {
    var now = Date.now();
    rlTimes = rlTimes.filter(function(t) { return now - t < RL_WINDOW; });
    return rlTimes.length;
  }
  function renderRl(force) {
    var c = rlCount();
    if (!force && c === rlLast) return;
    rlLast = c;
    rlVisual.innerHTML = "";
    for (var i = 0; i < RL_LIMIT; i++) {
      var b = document.createElement("div");
      b.className = "rl-bucket" + (i < c ? " filled" : "");
      rlVisual.appendChild(b);
    }
  }
  renderRl(true);
  setInterval(function() { renderRl(false); }, 500);
  formRl.addEventListener("submit", function(e) {
    e.preventDefault();
    if (rlCount() >= RL_LIMIT) {
      demoLog("consoleRl", "BLOCKED", "blocked", "Rate limit exceeded: 5 requests per 10 seconds.");
      var over = document.createElement("div");
      over.className = "rl-bucket over";
      rlVisual.appendChild(over);
      setTimeout(function() { if (over.parentNode) over.remove(); renderRl(true); }, 500);
      return;
    }
    rlTimes.push(Date.now());
    demoLog("consoleRl", "OK", "ok", "Request accepted (" + rlTimes.length + "/" + RL_LIMIT + ").");
    renderRl(true);
  });
}
// 11. Эффект печати в окне терминала root@m2xdev:~
var heroTermEl = document.getElementById("heroTerminal");
if (heroTermEl) {
  var termLines = Array.prototype.map.call(heroTermEl.querySelectorAll(".line"), function(el) {
    return { text: el.textContent, cls: el.className };
  });

  heroTermEl.style.minHeight = heroTermEl.offsetHeight + "px";
  heroTermEl.textContent = "";

  var lIdx = 0, cIdx = 0, curLine = null;
  function typeTermLine() {
    if (lIdx >= termLines.length) {
      var caret = document.createElement("span");
      caret.className = "term-caret";
      (heroTermEl.lastElementChild || heroTermEl).appendChild(caret);
      return;
    }
    var item = termLines[lIdx];
    if (cIdx === 0) {
      curLine = document.createElement("span");
      curLine.className = item.cls;
      heroTermEl.appendChild(curLine);
    }
    cIdx++;
    curLine.textContent = item.text.slice(0, cIdx);
    if (cIdx >= item.text.length) {
      lIdx++;
      cIdx = 0;
      setTimeout(typeTermLine, 120);
    } else {
      setTimeout(typeTermLine, 14);
    }
  }
  typeTermLine();
}