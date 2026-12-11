"use strict";

const GITHUB_USERNAME = "strsrt";
const CONTACT_EMAIL = "dktktkddhks@gmail.com";
const GITHUB_REPO_LIMIT = 6;

const root = document.documentElement;
const header = document.querySelector(".site-header");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const projectStatus = document.querySelector("#project-status");
const projectsGrid = document.querySelector("#projects-grid");
const backToTop = document.querySelector("#back-to-top");

const projectState = {
  status: "loading",
  repositories: [],
  error: ""
};

const formState = { errors: new Map() };

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 켜기" : "다크 모드 켜기");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#171a17" : "#f7f7f2";
}

try {
  setTheme(localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light");
} catch (error) {
  console.warn("테마 설정을 저장 공간에서 읽을 수 없습니다.", error);
  setTheme("light");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("테마 설정을 저장할 수 없습니다.", error);
  }
});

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

function createProjectCard(repository, index) {
  const {
    name,
    description,
    html_url: htmlUrl,
    homepage,
    language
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
        <span class="project-language"><span class="language-dot" aria-hidden="true"></span>${escapeHTML(language || "기타")}</span>
        <div class="project-links">
          <a href="${escapeHTML(repositoryUrl)}" target="_blank" rel="noreferrer">Repository ↗</a>
          ${demoLink}
        </div>
      </div>
    </article>`;
}

function renderProjects() {
  projectsGrid.replaceChildren();
  renderProjectStatus();

  if (projectState.status !== "success") return;

  projectsGrid.innerHTML = projectState.repositories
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

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.hasAttribute("aria-invalid")) validateField(field);
    feedback.textContent = "";
    feedback.classList.remove("is-success");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    feedback.textContent = "입력 내용을 확인해 주세요.";
    feedback.classList.remove("is-success");
    fields.find((field) => formState.errors.has(field.input.name))?.input.focus();
    return;
  }

  const [name, email, message] = fields.map(({ input }) => input.value.trim());
  const subject = encodeURIComponent(`[포트폴리오 문의] ${name}`);
  const body = encodeURIComponent(`${message}\n\n회신 이메일: ${email}`);
  feedback.textContent = "메일 앱에서 메시지를 확인하고 전송해 주세요.";
  feedback.classList.add("is-success");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
