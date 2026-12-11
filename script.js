"use strict";

const GITHUB_USERNAME = "strsrt";
const CONTACT_EMAIL = "dktktkddhks@gmail.com";
const GITHUB_REPO_LIMIT = 6;

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const projectStatus = document.querySelector("#project-status");
const projectsGrid = document.querySelector("#projects-grid");

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 켜기" : "다크 모드 켜기");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#171a17" : "#f7f7f2";
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  console.warn("테마 설정을 저장 공간에서 읽을 수 없습니다.", error);
}
setTheme(savedTheme === "dark" ? "dark" : "light");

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
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 열기" : "메뉴 닫기");
  navMenu.classList.toggle("is-open", !isOpen);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    navMenu.classList.remove("is-open");
  });
});

function setProjectMessage(kind, title, detail) {
  projectStatus.className = `project-status is-${kind}`;
  projectStatus.replaceChildren();
  const message = document.createElement("p");
  message.textContent = title;
  projectStatus.append(message);
  if (detail) {
    const description = document.createElement("p");
    description.className = "status-detail";
    description.textContent = detail;
    projectStatus.append(description);
  }
}

function createProjectCard(repo, index) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-topline";
  const number = document.createElement("span");
  number.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;
  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "↗";
  top.append(number, icon);

  const title = document.createElement("h3");
  title.textContent = repo.name;
  const description = document.createElement("p");
  description.textContent = repo.description || "프로젝트 설명이 아직 작성되지 않았습니다.";

  const bottom = document.createElement("div");
  bottom.className = "project-bottom";
  const language = document.createElement("span");
  language.className = "project-language";
  const languageDot = document.createElement("span");
  languageDot.className = "language-dot";
  languageDot.setAttribute("aria-hidden", "true");
  language.append(languageDot, document.createTextNode(repo.language || "기타"));

  const links = document.createElement("div");
  links.className = "project-links";
  const repositoryLink = document.createElement("a");
  repositoryLink.href = repo.html_url;
  repositoryLink.target = "_blank";
  repositoryLink.rel = "noreferrer";
  repositoryLink.textContent = "Repository ↗";
  links.append(repositoryLink);
  if (repo.homepage) {
    const demoLink = document.createElement("a");
    demoLink.href = repo.homepage;
    demoLink.target = "_blank";
    demoLink.rel = "noreferrer";
    demoLink.textContent = "Live ↗";
    links.append(demoLink);
  }
  bottom.append(language, links);
  card.append(top, title, description, bottom);
  return card;
}

async function loadProjects() {
  if (!GITHUB_USERNAME || GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    setProjectMessage(
      "empty",
      "GitHub 사용자명을 설정해 주세요.",
      "script.js의 GITHUB_USERNAME을 본인의 GitHub 아이디로 바꾸면 저장소가 여기에 표시됩니다."
    );
    return;
  }

  const profileLink = document.querySelector(".github-profile-link");
  profileLink.href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  projectStatus.className = "project-status";
  projectStatus.replaceChildren();
  const spinner = document.createElement("span");
  spinner.className = "loading-spinner";
  spinner.setAttribute("aria-hidden", "true");
  const loadingText = document.createElement("p");
  loadingText.textContent = "GitHub 프로젝트를 불러오는 중입니다...";
  projectStatus.append(spinner, loadingText);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=${GITHUB_REPO_LIMIT}`
    );
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("해당 GitHub 사용자를 찾을 수 없습니다. 사용자명을 확인해 주세요.");
      }
      if (response.status === 403 || response.status === 429) {
        throw new Error("GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 방문해 주세요.");
      }
      throw new Error(`GitHub API 요청에 실패했습니다. (HTTP ${response.status})`);
    }

    const repositories = await response.json();
    const visibleRepositories = repositories.filter((repo) => !repo.fork);
    if (visibleRepositories.length === 0) {
      setProjectMessage("empty", "아직 공개된 프로젝트가 없습니다.", "새로운 저장소가 생기면 이곳에 표시됩니다.");
      return;
    }

    projectsGrid.replaceChildren(
      ...visibleRepositories.map((repo, index) => createProjectCard(repo, index))
    );
    projectStatus.hidden = true;
  } catch (error) {
    console.error("GitHub 프로젝트를 불러오지 못했습니다.", error);
    setProjectMessage(
      "error",
      "프로젝트를 불러오지 못했습니다.",
      error instanceof Error ? error.message : "네트워크 상태를 확인한 뒤 다시 시도해 주세요."
    );
  }
}

loadProjects();

const contactEmailLink = document.querySelector(".contact-email");
contactEmailLink.href = `mailto:${CONTACT_EMAIL}`;
contactEmailLink.firstChild.textContent = `${CONTACT_EMAIL} `;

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
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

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
  field.error.textContent = message;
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
    fields.find((field) => field.input.getAttribute("aria-invalid") === "true")?.input.focus();
    return;
  }

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();
  const subject = encodeURIComponent(`[포트폴리오 문의] ${name}`);
  const body = encodeURIComponent(`${message}\n\n회신 이메일: ${email}`);
  feedback.textContent = "메일 앱에서 메시지를 확인하고 전송해 주세요.";
  feedback.classList.add("is-success");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
