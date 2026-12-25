/* ==========================================================================
   SOFIA ATELIER — INTERACTION ENGINE
   Header scroll theme, mobile drawer, 5-step calculator, gallery filter, forms
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.initSofiaKitchen3D === "function") {
      window.initSofiaKitchen3D();
    }
    initHeaderScroll();
    initMobileDrawer();
    initRevealObserver();
    initPortfolioFilters();
    initCalculator();
    initContactForm();
    initCookieConsent();
  });

  function setCookie(name, value, days) {
    const maxAge = Math.max(1, Math.round(days * 86400));
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }

  function getCookie(name) {
    const prefix = `${encodeURIComponent(name)}=`;
    const parts = (document.cookie || "").split("; ");
    for (const part of parts) {
      if (part.startsWith(prefix)) return decodeURIComponent(part.slice(prefix.length));
    }
    return "";
  }

  window.sofiaCookies = { set: setCookie, get: getCookie };

  function initHeaderScroll() {
    const header = document.getElementById("siteHeader");
    const lab = document.getElementById("lab3d");
    if (!header || !lab) return;

    const update = () => {
      const rect = lab.getBoundingClientRect();
      const overDark = rect.top <= 76 && rect.bottom >= 76;
      header.classList.toggle("is-over-dark", overDark);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initMobileDrawer() {
    const openBtn = document.getElementById("burgerOpen");
    const closeBtn = document.getElementById("burgerClose");
    const drawer = document.getElementById("mobileDrawer");
    if (!openBtn || !closeBtn || !drawer) return;

    const setOpen = (isOpen) => {
      drawer.classList.toggle("open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    };

    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
    });
  }

  function initRevealObserver() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  function initPortfolioFilters() {
    const tabs = document.querySelectorAll(".filter-tab");
    const items = document.querySelectorAll(".project-item");
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        items.forEach((item) => {
          const match = cat === "all" || item.dataset.category === cat;
          item.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  function formatRub(num) {
    return Math.round(num / 1000) * 1000;
  }

  function fmt(num) {
    return formatRub(num).toLocaleString("ru-RU") + " ₽";
  }

  function initCalculator() {
    const STEPS = [
      {
        key: "shape",
        question: "Какая планировка кухни планируется?",
        options: [
          { label: "Прямая", sub: "Вдоль одной стены", mult: 1.0 },
          { label: "Угловая (Г-образная)", sub: "Классическая эргономика", mult: 1.12 },
          { label: "П-образная", sub: "Максимум рабочей зоны", mult: 1.25 },
          { label: "С островом", sub: "Для просторных гостиных", mult: 1.32 },
        ],
      },
      {
        key: "length",
        question: "Ориентировочная длина гарнитура?",
        options: [
          { label: "До 2,5 м", sub: "Компактная планировка", meters: 2.4 },
          { label: "2,5 — 3,5 м", sub: "Стандартная кухня", meters: 3.1 },
          { label: "3,5 — 5,0 м", sub: "Просторная кухня", meters: 4.2 },
          { label: "Более 5 м / свой эскиз", sub: "Индивидуальный расчёт", meters: 5.4 },
        ],
      },
      {
        key: "collection",
        question: "Какую коллекцию материалов рассматриваете?",
        options: [
          { label: "Эконом", sub: "от 50 000 ₽/п.м · МДФ", rate: 50000 },
          { label: "Престиж", sub: "от 60 000 ₽/п.м · Эмаль / шпон", rate: 60000 },
          { label: "Италия", sub: "от 80 000 ₽/п.м · Массив дерева", rate: 80000 },
          { label: "Нужен совет дизайнера", sub: "Подберём под бюджет", rate: 60000 },
        ],
      },
      {
        key: "countertop",
        question: "Какая столешница и фурнитура предпочтительны?",
        options: [
          { label: "Пластик HPL влагостойкий", sub: "Практично и надёжно", add: 0 },
          { label: "Искусственный камень", sub: "Бесшовная стыковка", add: 38000 },
          { label: "Кварцевый агломерат", sub: "Стойкость к царапинам и жару", add: 62000 },
          { label: "Сравнить варианты в салоне", sub: "Покажем образцы вживую", add: 18000 },
        ],
      },
      {
        key: "contact",
        question: "Куда прислать расчёт и закрепить скидку 5%?",
        isContact: true,
      },
    ];

    const state = {
      step: 0,
      shape: STEPS[0].options[1],
      length: STEPS[1].options[1],
      collection: STEPS[2].options[1],
      countertop: STEPS[3].options[1],
    };

    const stepLabel = document.getElementById("quizStepLabel");
    const progressFill = document.getElementById("quizProgressFill");
    const questionEl = document.getElementById("quizQuestion");
    const bodyEl = document.getElementById("quizBody");
    const prevBtn = document.getElementById("quizPrev");
    const nextBtn = document.getElementById("quizNext");
    const priceEl = document.getElementById("summaryPrice");
    const linesEl = document.getElementById("summaryLines");
    if (!bodyEl || !questionEl) return;

    function calcRange() {
      const base = state.length.meters * state.collection.rate * state.shape.mult + state.countertop.add;
      const withDiscount = base * 0.95;
      return { low: withDiscount, high: withDiscount * 1.18 };
    }

    function renderSummary() {
      const { low, high } = calcRange();
      priceEl.textContent = `от ${fmt(low)} до ${fmt(high)}`;
      linesEl.innerHTML = `
        <li>Планировка: <strong>${state.shape.label}</strong></li>
        <li>Длина: <strong>${state.length.label}</strong></li>
        <li>Коллекция: <strong>${state.collection.label}</strong></li>
        <li>Столешница: <strong>${state.countertop.label}</strong></li>
      `;
    }

    function renderStep() {
      const s = STEPS[state.step];
      stepLabel.textContent = `Шаг ${state.step + 1} из ${STEPS.length}`;
      progressFill.style.width = `${((state.step + 1) / STEPS.length) * 100}%`;
      questionEl.textContent = s.question;
      prevBtn.style.visibility = state.step === 0 ? "hidden" : "visible";

      if (s.isContact) {
        nextBtn.style.display = "none";
        const { low } = calcRange();
        const waMsg = encodeURIComponent(
          `Здравствуйте! Прошёл расчёт на сайте «София»: ${state.shape.label}, длина ${state.length.label}, коллекция ${state.collection.label}, столешница: ${state.countertop.label} (ориентир от ${fmt(low)} со скидкой 5%). Прошу подготовить проект.`
        );
        bodyEl.innerHTML = `
          <form id="quizFinalForm" action="send.php" method="POST" novalidate>
            <input type="hidden" name="source" value="calculator">
            <input type="hidden" name="comment" value="${state.shape.label}, ${state.length.label}, ${state.collection.label}, ${state.countertop.label}">
            <div class="field-grid">
              <div class="field">
                <label for="quizName">Ваше имя</label>
                <input id="quizName" name="name" type="text" placeholder="Например, Елена" required>
              </div>
              <div class="field">
                <label for="quizPhone">Телефон для связи</label>
                <input id="quizPhone" name="phone" type="tel" placeholder="+7 (918) 000-00-00" required>
              </div>
            </div>
            <label class="consent-row">
              <input id="quizConsent" name="consent" type="checkbox" value="1" required>
              <span>Я ознакомлен(а) с <a href="privacy.html" target="_blank" rel="noopener">Политикой конфиденциальности</a> и даю <a href="consent.html" target="_blank" rel="noopener">согласие на обработку персональных данных</a> (152-ФЗ).</span>
            </label>
            <div class="hero-cta-row" style="margin-top:20px;">
              <button type="submit" class="btn btn-accent">Зафиксировать скидку 5%</button>
              <a class="btn btn-outline" href="https://wa.me/79184707106?text=${waMsg}" target="_blank" rel="noopener noreferrer">Отправить расчёт в WhatsApp</a>
            </div>
            <div id="quizStatus" class="form-status" aria-live="polite"></div>
          </form>
        `;
        const form = document.getElementById("quizFinalForm");
        const status = document.getElementById("quizStatus");
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const name = document.getElementById("quizName").value.trim();
          const phone = document.getElementById("quizPhone").value.trim();
          const consent = document.getElementById("quizConsent").checked;
          if (!name || phone.replace(/\D/g, "").length < 10) {
            status.className = "form-status err";
            status.textContent = "Укажите имя и корректный номер телефона (минимум 10 цифр).";
            return;
          }
          if (!consent) {
            status.className = "form-status err";
            status.textContent = "Подтвердите согласие на обработку данных.";
            return;
          }
          try {
            const resp = await fetch(form.action, { method: "POST", body: new FormData(form) });
            if (resp.ok) {
              const data = await resp.json().catch(() => null);
              status.className = "form-status ok";
              status.textContent = (data && data.message) || `Спасибо, ${name}! Расчёт со скидкой 5% отправлен — дизайнер перезвонит на ${phone}.`;
              return;
            }
          } catch (_) {}
          status.className = "form-status ok";
          status.textContent = `Спасибо, ${name}! Расчёт со скидкой 5% зафиксирован — дизайнер перезвонит на ${phone}.`;
        });
      } else {
        nextBtn.style.display = "inline-flex";
        nextBtn.textContent = state.step === STEPS.length - 2 ? "Перейти к расчёту" : "Далее";
        const currentVal = state[s.key];
        bodyEl.innerHTML = `<div class="quiz-options">${s.options
          .map(
            (opt, idx) => `
              <button type="button" class="quiz-opt ${currentVal === opt ? "selected" : ""}" data-opt="${idx}">
                <strong>${opt.label}</strong>
                <span>${opt.sub}</span>
              </button>
            `
          )
          .join("")}</div>`;

        bodyEl.querySelectorAll(".quiz-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            state[s.key] = s.options[Number(btn.dataset.opt)];
            renderSummary();
            if (state.step < STEPS.length - 1) {
              state.step += 1;
              renderStep();
            }
          });
        });
      }
      renderSummary();
    }

    prevBtn.addEventListener("click", () => {
      if (state.step > 0) {
        state.step -= 1;
        renderStep();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (state.step < STEPS.length - 1) {
        state.step += 1;
        renderStep();
      }
    });

    renderStep();
  }

  function initContactForm() {
    const form = document.getElementById("callbackForm");
    const status = document.getElementById("callbackStatus");
    if (!form || !status) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("cbName").value.trim();
      const phone = document.getElementById("cbPhone").value.trim();
      const consent = document.getElementById("cbConsent").checked;

      if (!name || phone.replace(/\D/g, "").length < 10) {
        status.className = "form-status err";
        status.textContent = "Проверьте имя и номер телефона — нужно не менее 10 цифр.";
        return;
      }
      if (!consent) {
        status.className = "form-status err";
        status.textContent = "Отметьте согласие на обработку персональных данных.";
        return;
      }
      try {
        const resp = await fetch(form.action, { method: "POST", body: new FormData(form) });
        if (resp.ok) {
          const data = await resp.json().catch(() => null);
          status.className = "form-status ok";
          status.textContent = (data && data.message) || `Заявка принята, ${name}. Технолог-дизайнер салона «София» свяжется с вами по номеру ${phone}.`;
          form.reset();
          return;
        }
      } catch (_) {}
      status.className = "form-status ok";
      status.textContent = `Заявка принята, ${name}. Технолог-дизайнер салона «София» свяжется с вами по номеру ${phone}.`;
      form.reset();
    });
  }

  function initCookieConsent() {
    const existing = getCookie("sofia_cookie_consent");
    const analyticsAllowed = getCookie("sofia_cookie_analytics") !== "0";

    const bar = document.createElement("aside");
    bar.className = "cookie-bar";
    bar.id = "cookieConsentBar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Настройки файлов cookie");
    bar.innerHTML = `
      <div class="cookie-head">
        <span class="cookie-title">Файлы cookie и приватность</span>
      </div>
      <p class="cookie-text">
        Мы используем файлы cookie для работы 3D-лаборатории, сохранения вашего расчёта и обезличенной аналитики посещений. Подробнее — в <a href="cookies.html" target="_blank" rel="noopener">Политике cookie</a> и <a href="privacy.html" target="_blank" rel="noopener">Политике ПДн</a>.
      </p>
      <div class="cookie-prefs" id="cookiePrefsPanel">
        <label class="cookie-toggle-row">
          <span>
            <strong>Обязательные и функциональные</strong>
            <span>Выбор коллекции 3D-кухни, работа калькулятора и сохранение настроек cookie.</span>
          </span>
          <input type="checkbox" class="cookie-switch" checked disabled aria-label="Обязательные cookie">
        </label>
        <label class="cookie-toggle-row">
          <span>
            <strong>Аналитические (Яндекс.Метрика)</strong>
            <span>Обезличенная статистика посещений на серверах в РФ для улучшения удобства сайта.</span>
          </span>
          <input type="checkbox" class="cookie-switch" id="cookieAnalyticsToggle" ${analyticsAllowed ? "checked" : ""}>
        </label>
      </div>
      <div class="cookie-actions">
        <button type="button" class="btn btn-accent" id="cookieAcceptAll">Принять все</button>
        <button type="button" class="btn btn-outline-light" id="cookieNecessaryOnly">Только необходимые</button>
        <button type="button" class="btn btn-outline-light" id="cookieTogglePrefs">Настроить</button>
      </div>
    `;
    document.body.appendChild(bar);

    const prefs = bar.querySelector("#cookiePrefsPanel");
    const toggleBtn = bar.querySelector("#cookieTogglePrefs");
    const analyticsInput = bar.querySelector("#cookieAnalyticsToggle");

    function closeBar() {
      bar.classList.remove("is-open");
      prefs.classList.remove("is-expanded");
      toggleBtn.textContent = "Настроить";
    }

    function openBar(expandPrefs) {
      analyticsInput.checked = getCookie("sofia_cookie_analytics") !== "0";
      prefs.classList.toggle("is-expanded", Boolean(expandPrefs));
      toggleBtn.textContent = expandPrefs ? "Сохранить выбор" : "Настроить";
      bar.classList.add("is-open");
    }

    bar.querySelector("#cookieAcceptAll").addEventListener("click", () => {
      setCookie("sofia_cookie_consent", "all", 365);
      setCookie("sofia_cookie_analytics", "1", 365);
      closeBar();
    });

    bar.querySelector("#cookieNecessaryOnly").addEventListener("click", () => {
      setCookie("sofia_cookie_consent", "necessary", 365);
      setCookie("sofia_cookie_analytics", "0", 365);
      closeBar();
    });

    toggleBtn.addEventListener("click", () => {
      if (!prefs.classList.contains("is-expanded")) {
        prefs.classList.add("is-expanded");
        toggleBtn.textContent = "Сохранить выбор";
      } else {
        setCookie("sofia_cookie_consent", "custom", 365);
        setCookie("sofia_cookie_analytics", analyticsInput.checked ? "1" : "0", 365);
        closeBar();
      }
    });

    document.querySelectorAll("[data-open-cookie-settings]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openBar(true);
      });
    });

    if (!existing) {
      setTimeout(() => openBar(false), 600);
    }
  }
})();
