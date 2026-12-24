"use strict";

const GITHUB_USERNAME = "strsrt";
const CONTACT_EMAIL = "dktktkddhks@gmail.com";
const GITHUB_REPO_LIMIT = 6;
const FORMSPREE_ENDPOINT = "";

const root = document.documentElement;
const header = document.querySelector(".site-header");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const projectFilters = document.querySelector("#project-filters");
const projectStatus = document.querySelector("#project-status");
const projectsGrid = document.querySelector("#projects-grid");
const backToTop = document.querySelector("#back-to-top");
const systemColorScheme = window.matchMedia("(prefers-color-scheme: dark)");

const projectState = {
  status: "loading",
  repositories: [],
  error: "",
  selectedLanguage: "all"
};

<<<<<<< HEAD:js/script.js
const formState = { errors: new Map() };
let hasSavedThemePreference = false;
=======
const formState = { errors: new Map(), status: "idle" };
>>>>>>> 5cad666 (feat: Formspree 연동 결과 추가):js/app.js

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 켜기" : "다크 모드 켜기");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#171a17" : "#f7f7f2";
}

try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  hasSavedThemePreference = savedTheme === "light" || savedTheme === "dark";
  setTheme(
    hasSavedThemePreference
      ? savedTheme
      : systemColorScheme.matches
        ? "dark"
        : "light"
  );
} catch (error) {
  console.warn("테마 설정을 저장 공간에서 읽을 수 없습니다.", error);
  setTheme(systemColorScheme.matches ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  hasSavedThemePreference = true;
  setTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("테마 설정을 저장할 수 없습니다.", error);
  }
});

systemColorScheme.addEventListener("change", (event) => {
  if (!hasSavedThemePreference) {
    setTheme(event.matches ? "dark" : "light");
  }
});

const typingText = document.querySelector(".typing-text");
const typingValue = typingText.textContent;
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typingText.textContent = "";
  let typedCharacterCount = 0;
  const typingTimer = window.setInterval(() => {
    typedCharacterCount += 1;
    typingText.textContent = typingValue.slice(0, typedCharacterCount);
    if (typedCharacterCount >= typingValue.length) {
      window.clearInterval(typingTimer);
    }
  }, 180);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
  });
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function renderProjectStatus() {
  projectStatus.className = "project-status";
  projectStatus.hidden = false;
  projectStatus.replaceChildren();

  if (projectState.status === "loading") {
    projectStatus.innerHTML = '<span class="loading-spinner" aria-hidden="true"></span><p>GitHub 프로젝트를 불러오는 중입니다...</p>';
    return;
  }

  if (projectState.status === "error") {
    projectStatus.classList.add("is-error");
    projectStatus.innerHTML = `<p>프로젝트를 불러올 수 없습니다.</p><p class="status-detail">${escapeHTML(projectState.error)}</p><button class="retry-button" id="retry-projects" type="button">다시 시도</button>`;
    projectStatus.querySelector("#retry-projects").addEventListener("click", loadProjects);
    return;
  }

  if (projectState.status === "empty") {
    projectStatus.classList.add("is-empty");
    projectStatus.innerHTML = "<p>표시할 프로젝트가 없습니다.</p>";
    return;
  }

  projectStatus.hidden = true;
}

function getRepositoryLanguage(repository) {
  return repository.language || "기타";
}

function renderProjectFilters() {
  projectFilters.replaceChildren();
  projectFilters.hidden = projectState.status !== "success";
  if (projectFilters.hidden) return;

  const languages = [...new Set(projectState.repositories.map(getRepositoryLanguage))]
    .sort((firstLanguage, secondLanguage) => firstLanguage.localeCompare(secondLanguage));
  const options = ["all", ...languages];

  options.forEach((language) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.dataset.language = language;
    button.textContent = language === "all" ? "전체" : language;
    button.setAttribute("aria-pressed", String(projectState.selectedLanguage === language));
    projectFilters.append(button);
  });
}

projectFilters.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("button[data-language]")
    : null;
  if (!button || !projectFilters.contains(button)) return;

  projectState.selectedLanguage = button.dataset.language;
  renderProjects();
});

function createProjectCard(repository, index) {
  const {
    name,
    description,
    html_url: htmlUrl,
    homepage
  } = repository;
  const repositoryUrl = safeExternalUrl(htmlUrl);
  const demoUrl = safeExternalUrl(homepage);
  const demoLink = demoUrl
    ? `<a href="${escapeHTML(demoUrl)}" target="_blank" rel="noreferrer">Live ↗</a>`
    : "";

  return `
    <article class="project-card">
      <div class="project-topline">
        <span>PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        <span class="project-icon" aria-hidden="true">↗</span>
      </div>
      <h3>${escapeHTML(name)}</h3>
      <p>${escapeHTML(description || "프로젝트 설명이 아직 작성되지 않았습니다.")}</p>
      <div class="project-bottom">
        <span class="project-language"><span class="language-dot" aria-hidden="true"></span>${escapeHTML(getRepositoryLanguage(repository))}</span>
        <div class="project-links">
          <a href="${escapeHTML(repositoryUrl)}" target="_blank" rel="noreferrer">Repository ↗</a>
          ${demoLink}
        </div>
      </div>
    </article>`;
}

function renderProjects() {
  projectsGrid.replaceChildren();
  renderProjectFilters();
  renderProjectStatus();

  if (projectState.status !== "success") return;

  const visibleRepositories = projectState.selectedLanguage === "all"
    ? projectState.repositories
    : projectState.repositories.filter(
      (repository) => getRepositoryLanguage(repository) === projectState.selectedLanguage
    );

  if (visibleRepositories.length === 0) {
    projectStatus.classList.add("is-empty");
    projectStatus.hidden = false;
    projectStatus.textContent = "선택한 언어의 프로젝트가 없습니다.";
    return;
  }

  projectsGrid.innerHTML = visibleRepositories
    .map((repository, index) => createProjectCard(repository, index))
    .join("");
}

async function loadProjects() {
  projectState.status = "loading";
  projectState.repositories = [];
  projectState.error = "";
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=30`
    );
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("GitHub 사용자명을 확인해 주세요.");
      }
      if (response.status === 403 || response.status === 429) {
        throw new Error("GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.");
      }
      throw new Error(`GitHub API 요청 실패 (HTTP ${response.status})`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("GitHub API가 올바른 저장소 목록을 반환하지 않았습니다.");
    }
    const visibleRepositories = repositories
      .filter((repository) => !repository.fork && !repository.archived && safeExternalUrl(repository.html_url))
      .slice(0, GITHUB_REPO_LIMIT);

    projectState.repositories = visibleRepositories;
    projectState.status = visibleRepositories.length ? "success" : "empty";
    projectState.selectedLanguage = "all";
  } catch (error) {
    console.error("GitHub 프로젝트를 불러오지 못했습니다.", error);
    projectState.status = "error";
    projectState.error = error instanceof Error ? error.message : "네트워크 상태를 확인해 주세요.";
  }

  renderProjects();
}

const profileLink = document.querySelector(".github-profile-link");
profileLink.href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
document.querySelector(".contact-email").href = `mailto:${CONTACT_EMAIL}`;
document.querySelector(".footer-github").href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
document.querySelector(".footer-email").href = `mailto:${CONTACT_EMAIL}`;
loadProjects();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

function updateScrollUI() {
  const isScrolled = window.scrollY >= 60;
  header.classList.toggle("is-scrolled", isScrolled);
  backToTop.classList.toggle("is-visible", window.scrollY >= 300);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");
const fields = [
  {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    validate: (value) => value.trim().length >= 2 ? "" : "이름을 두 글자 이상 입력해 주세요."
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "올바른 이메일 주소를 입력해 주세요."
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    validate: (value) => value.trim().length >= 10 ? "" : "메시지를 10자 이상 입력해 주세요."
  }
];

function validateField(field) {
  const message = field.validate(field.input.value);
  if (message) formState.errors.set(field.input.name, message);
  else formState.errors.delete(field.input.name);
  field.error.textContent = formState.errors.get(field.input.name) || "";
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

const submitButton = form.querySelector('button[type="submit"]');
const submitButtonLabel = submitButton.textContent;

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.hasAttribute("aria-invalid")) validateField(field);
    feedback.textContent = "";
    feedback.classList.remove("is-success");
    feedback.classList.remove("is-error");
    formState.status = "idle";
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    formState.status = "invalid";
    feedback.textContent = "입력 내용을 확인해 주세요.";
    feedback.classList.remove("is-success");
    feedback.classList.remove("is-error");
    fields.find((field) => formState.errors.has(field.input.name))?.input.focus();
    return;
  }

<<<<<<< HEAD:js/script.js
  let formspreeUrl;
  try {
    const endpoint = new URL(FORMSPREE_ENDPOINT);
    if (endpoint.origin === "https://formspree.io" && /^\/f\/[^/]+$/.test(endpoint.pathname)) {
      formspreeUrl = endpoint.href;
    }
  } catch {
    formspreeUrl = "";
  }

  if (!formspreeUrl) {
    feedback.textContent = "이메일 전송 서비스가 아직 설정되지 않았습니다. Formspree endpoint를 등록해 주세요.";
    feedback.classList.remove("is-success");
    return;
  }

  const [name, email, message] = fields.map(({ input }) => input.value.trim());
  const submitButton = form.querySelector(".submit-button");
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "전송 중...";
  feedback.textContent = "";
  feedback.classList.remove("is-success");

  try {
    const response = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    });
    if (!response.ok) {
      throw new Error(`Formspree 요청 실패 (HTTP ${response.status})`);
    }

=======
  formState.status = "sending";
  submitButton.disabled = true;
  submitButton.textContent = "전송 중...";
  feedback.textContent = "문의 내용을 전송하고 있습니다.";
  feedback.classList.remove("is-success", "is-error");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    const result = await response.json();
    if (!response.ok) {
      const details = Array.isArray(result.errors)
        ? result.errors.map(({ message: errorMessage }) => errorMessage).join(" ")
        : "";
      throw new Error(details || `전송에 실패했습니다. (HTTP ${response.status})`);
    }

    formState.status = "success";
>>>>>>> 5cad666 (feat: Formspree 연동 결과 추가):js/app.js
    form.reset();
    formState.errors.clear();
    fields.forEach(({ input, error }) => {
      input.removeAttribute("aria-invalid");
      error.textContent = "";
    });
<<<<<<< HEAD:js/script.js
    feedback.textContent = "메시지를 전송했습니다. 감사합니다.";
    feedback.classList.add("is-success");
  } catch (error) {
    console.error("메시지를 전송하지 못했습니다.", error);
    feedback.textContent = "메시지 전송에 실패했습니다. 네트워크와 Formspree 설정을 확인한 뒤 다시 시도해 주세요.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
=======
    feedback.textContent = "문의가 전송되었습니다. 연락 주셔서 감사합니다.";
    feedback.classList.add("is-success");
  } catch (error) {
    console.error("문의 메일을 전송하지 못했습니다.", error);
    formState.status = "error";
    feedback.textContent = error instanceof Error
      ? `전송에 실패했습니다. ${error.message} 잠시 후 다시 시도해 주세요.`
      : "문의 전송에 실패했습니다. 네트워크를 확인하고 다시 시도해 주세요.";
    feedback.classList.add("is-error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = submitButtonLabel;
>>>>>>> 5cad666 (feat: Formspree 연동 결과 추가):js/app.js
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
