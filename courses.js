// Single source of truth for course data and card markup.
(function (global) {
  const courses = [
    {
      id: 1,
      title: "React for Beginners",
      description:
        "Learn the basics of React including components, hooks, and state management.",
      image: "https://miro.medium.com/max/1400/1*J0R7aWgIHs_wEim7o22nIg.png",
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
      image: "https://cdn.iconscout.com/icon/free/png-256/html5-40-1175193.png",
    },
    {
      id: 4,
      title: "Node.js Introduction",
      description:
        "Get started with server-side development using Node.js and Express.",
      image: "https://nodejs.org/static/images/logo.svg",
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

  function findCourse(id) {
    return courses.find((course) => course.id === Number(id));
  }

  function createCourseCard(course, { detailButton = false } = {}) {
    const card = document.createElement("div");
    card.classList.add("course-card");
    card.dataset.id = course.id;
    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}" />
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      ${detailButton ? '<button class="detail-btn">View Details</button>' : ""}
    `;
    return card;
  }

  function renderCourses(container, options) {
    if (!container) return;
    container.innerHTML = "";
    courses.forEach((course) => {
      container.appendChild(createCourseCard(course, options));
    });
  }

  global.Courses = { all: courses, findCourse, createCourseCard, renderCourses };
})(window);
