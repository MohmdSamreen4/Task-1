const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with HTML, CSS and JS",
    github: "https://github.com/yourusername/portfolio"
  },
  {
    title: "Student Management System",
    description: "Java CRUD project",
    github: "https://github.com/yourusername/student-management"
  }
];

const projectSection = document.getElementById("projects");

projects.forEach(project => {
  const card = document.createElement("div");

  card.classList.add("card");

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.github}" target="_blank">GitHub</a>
  `;

  projectSection.appendChild(card);
});