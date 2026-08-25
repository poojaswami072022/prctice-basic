// Courses data
const courses = [
  {
    id: 1,
    title: "React for Beginners",
    description:
      "Learn the basics of React including components, hooks, and state management.",
    image:
      "https://miro.medium.com/max/1400/1*J0R7aWgIHs_wEim7o22nIg.png",
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    description:
      "Master JavaScript fundamentals with practical examples and exercises.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
  },
  {
    id: 3,
    title: "HTML & CSS Fundamentals",
    description:
      "Learn to build beautiful websites with HTML and CSS by creating responsive layouts.",
    image:
      "https://cdn.iconscout.com/icon/free/png-256/html5-40-1175193.png",
  },
  {
    id: 4,
    title: "Node.js Introduction",
    description:
      "Get started with server-side development using Node.js and Express.",
    image:
      "https://nodejs.org/static/images/logo.svg",
  },
  {
    id: 5,
    title: "Python for Data Science",
    description:
      "Explore Python with libraries like pandas and numpy for data analysis.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
  },
];

// DOM elements
const coursesGrid = document.querySelector(".courses-grid");

// Only http(s) image URLs are allowed, so data:/javascript: URLs cannot be injected
function safeImageUrl(url) {
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? parsed.href
      : "";
  } catch {
    return "";
  }
}

// Render courses in grid
function renderCourses() {
  if (!coursesGrid) return;
  coursesGrid.replaceChildren();
  courses.forEach((course) => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    const img = document.createElement("img");
    img.src = safeImageUrl(course.image);
    img.alt = course.title;

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description;

    card.append(img, title, description);
    coursesGrid.appendChild(card);
  });
}

// Run on load
renderCourses();

// Navbar hamburger toggle
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// Modal elements
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const loginClose = document.getElementById("loginClose");
const registerClose = document.getElementById("registerClose");

const mobileLoginBtn = document.getElementById("mobileLoginBtn");
const mobileRegisterBtn = document.getElementById("mobileRegisterBtn");

// Open modals
loginBtn?.addEventListener("click", () => openModal(loginModal));
registerBtn?.addEventListener("click", () => openModal(registerModal));
mobileLoginBtn?.addEventListener("click", () => {
  mobileMenu?.classList.add("hidden");
  openModal(loginModal);
});
mobileRegisterBtn?.addEventListener("click", () => {
  mobileMenu?.classList.add("hidden");
  openModal(registerModal);
});

// Close modals
loginClose?.addEventListener("click", () => closeModal(loginModal));
registerClose?.addEventListener("click", () => closeModal(registerModal));

// Close modals on outside click
window.addEventListener("click", (e) => {
  if (e.target === loginModal) closeModal(loginModal);
  if (e.target === registerModal) closeModal(registerModal);
});

function openModal(modal) {
  modal?.classList.remove("hidden");
}

function closeModal(modal) {
  modal?.classList.add("hidden");
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Handle Login form submit
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  // Client-side checks only; a real backend must authenticate the credentials
  if (EMAIL_PATTERN.test(email) && password.length >= 6) {
    alert(`Logged in as ${email}`);
    e.target.reset();
    closeModal(loginModal);
  } else {
    alert("Please enter a valid email and password (6+ characters).");
  }
});

// Handle Register form submit
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;

  if (!name || name.length < 3) {
    alert("Name must be at least 3 characters long.");
    return;
  }
  if (!EMAIL_PATTERN.test(email)) {
    alert("Please enter a valid email.");
    return;
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  alert(`Registration successful! Welcome, ${name}`);
  e.target.reset();
  closeModal(registerModal);
});
