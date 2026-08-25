const { byId, qs, show, hide, toggleHidden, onClick, handleFormSubmit, valueOf } =
  window.Utils;
const { findCourse, renderCourses } = window.Courses;

// Courses grid (landing page) and course list with detail buttons (index2)
renderCourses(qs(".courses-grid"));
renderCourses(qs(".course-list"), { detailButton: true });

// Navbar hamburger toggle
const mobileMenu = byId("mobileMenu");
onClick(byId("hamburger"), () => toggleHidden(mobileMenu));

// Auth modals
const loginModal = byId("loginModal");
const registerModal = byId("registerModal");

onClick(byId("loginBtn"), () => show(loginModal));
onClick(byId("registerBtn"), () => show(registerModal));
onClick(byId("mobileLoginBtn"), () => {
  hide(mobileMenu);
  show(loginModal);
});
onClick(byId("mobileRegisterBtn"), () => {
  hide(mobileMenu);
  show(registerModal);
});

onClick(byId("loginClose"), () => hide(loginModal));
onClick(byId("registerClose"), () => hide(registerModal));

// Close modals on outside click
window.addEventListener("click", (e) => {
  [loginModal, registerModal].forEach((modal) => {
    if (modal && e.target === modal) hide(modal);
  });
});

handleFormSubmit(byId("loginForm"), {
  validate: () => {
    const email = valueOf("loginEmail");
    const password = valueOf("loginPassword", { trim: false });
    return [
      {
        valid: Boolean(email) && password.length >= 6,
        message: "Please enter a valid email and password (6+ characters).",
      },
    ];
  },
  onSuccess: () => {
    alert(`Logged in as ${valueOf("loginEmail")}`);
    hide(loginModal);
  },
});

handleFormSubmit(byId("registerForm"), {
  validate: () => {
    const name = valueOf("regName");
    const email = valueOf("regEmail");
    const password = valueOf("regPassword", { trim: false });
    const confirmPassword = valueOf("regConfirmPassword", { trim: false });
    return [
      {
        valid: Boolean(name) && name.length >= 3,
        message: "Name must be at least 3 characters long.",
      },
      { valid: Boolean(email), message: "Please enter a valid email." },
      {
        valid: password.length >= 6,
        message: "Password must be at least 6 characters.",
      },
      {
        valid: password === confirmPassword,
        message: "Passwords do not match.",
      },
    ];
  },
  onSuccess: () => {
    alert(`Registration successful! Welcome, ${valueOf("regName")}`);
    hide(registerModal);
  },
});

// Course detail panel (index2)
const detailPanel = qs(".course-detail");
if (detailPanel) {
  const detailTitle = byId("detailTitle");
  const detailImage = byId("detailImage");
  const detailDescription = byId("detailDescription");

  onClick(qs(".course-list"), (e) => {
    const button = e.target.closest(".detail-btn");
    if (!button) return;
    const course = findCourse(button.closest(".course-card").dataset.id);
    if (!course) return;
    detailTitle.textContent = course.title;
    detailImage.src = course.image;
    detailImage.alt = course.title;
    detailDescription.textContent = course.description;
    show(detailPanel);
  });

  onClick(byId("closeDetail"), () => hide(detailPanel));
}
