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

// Looks up a required element, throwing a descriptive error when missing
// instead of letting a null dereference fail later with a cryptic message.
function requireElement(selector) {
  const element = document.querySelector(selector);
  if (!element) {
    throw new Error(`Required element not found: ${selector}`);
  }
  return element;
}

// Render courses in grid
function renderCourses() {
  const coursesGrid = requireElement(".courses-grid");
  coursesGrid.innerHTML = "";
  courses.forEach((course) => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    const img = document.createElement("img");
    img.src = course.image;
    img.alt = course.title;
    img.addEventListener("error", () => {
      console.error(`Failed to load image for course "${course.title}": ${course.image}`);
      img.alt = `${course.title} (image unavailable)`;
    });

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description;

    card.append(img, title, description);
    coursesGrid.appendChild(card);
  });
}

function initNavbar() {
  const hamburger = requireElement("#hamburger");
  const mobileMenu = requireElement("#mobileMenu");

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

function openModal(modal) {
  modal.classList.remove("hidden");
}

function closeModal(modal) {
  modal.classList.add("hidden");
}

function initModals() {
  const loginBtn = requireElement("#loginBtn");
  const registerBtn = requireElement("#registerBtn");
  const loginModal = requireElement("#loginModal");
  const registerModal = requireElement("#registerModal");
  const loginClose = requireElement("#loginClose");
  const registerClose = requireElement("#registerClose");

  const mobileLoginBtn = requireElement("#mobileLoginBtn");
  const mobileRegisterBtn = requireElement("#mobileRegisterBtn");
  const mobileMenu = requireElement("#mobileMenu");

  // Open modals
  loginBtn.addEventListener("click", () => openModal(loginModal));
  registerBtn.addEventListener("click", () => openModal(registerModal));
  mobileLoginBtn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    openModal(loginModal);
  });
  mobileRegisterBtn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    openModal(registerModal);
  });

  // Close modals
  loginClose.addEventListener("click", () => closeModal(loginModal));
  registerClose.addEventListener("click", () => closeModal(registerModal));

  // Close modals on outside click
  window.addEventListener("click", (e) => {
    if (e.target === loginModal) closeModal(loginModal);
    if (e.target === registerModal) closeModal(registerModal);
  });
}

function initForms() {
  const loginForm = requireElement("#loginForm");
  const registerForm = requireElement("#registerForm");
  const loginModal = requireElement("#loginModal");
  const registerModal = requireElement("#registerModal");

  // Handle Login form submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = requireElement("#loginEmail").value.trim();
    const password = requireElement("#loginPassword").value;

    // Simple validation
    if (email && password.length >= 6) {
      alert(`Logged in as ${email}`);
      e.target.reset();
      closeModal(loginModal);
    } else {
      alert("Please enter a valid email and password (6+ characters).");
    }
  });

  // Handle Register form submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = requireElement("#regName").value.trim();
    const email = requireElement("#regEmail").value.trim();
    const password = requireElement("#regPassword").value;
    const confirmPassword = requireElement("#regConfirmPassword").value;

    if (!name || name.length < 3) {
      alert("Name must be at least 3 characters long.");
      return;
    }
    if (!email) {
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
}

// Runs each init step independently so a failure in one (e.g. a page that
// lacks some of the elements) is reported without preventing the rest of
// the page from initializing.
function init() {
  const steps = [
    ["renderCourses", renderCourses],
    ["initNavbar", initNavbar],
    ["initModals", initModals],
    ["initForms", initForms],
  ];

  steps.forEach(([name, step]) => {
    try {
      step();
    } catch (error) {
      console.error(`Initialization step "${name}" failed:`, error);
    }
  });
}

init();
