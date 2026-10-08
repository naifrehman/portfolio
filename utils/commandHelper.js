/**
 * @fileoverview Command helper utilities for the terminal interface.
 */

/**
 * @typedef {Object} CommandDefinition
 * @property {string} command
 * @property {string} description
 */

/**
 * @typedef {Object} Project
 * @property {string} name
 * @property {string} description
 * @property {string} link
 * @property {string[]} stack
 */

/**
 * @typedef {Object} Contact
 * @property {string} medium
 * @property {string} username
 * @property {string} link
 */
const COMMANDS = [
  {
    command: "about",
    description: "About Me",
  },
  {
    command: "education",
    description: "My Education",
  },
  {
    command: "skills",
    description: "My Skills",
  },
  {
    command: "projects",
    description: "My Projects",
  },
  {
    command: "resume",
    description: "My Resume",
  },
  {
    command: "contact",
    description: "Contact Me",
  },
  {
    command: "clear",
    description: "Clear terminal",
  },
];

const getProjects = async () => {
  const projects = await (await fetch("/api/projects")).json();
  const projectHTML =
    `<h3>My Projects (Scroll for more)</h3>` +
    projects
      .map(
        (project) => `<div class="command">
        <a href="${project.link}" target="_blank"><b class="command">${
          project.name
        }</b></a> - <b>${project.stack.join(", ")}</b>
        <p class="meaning">${project.description}</p>
      </div>`
      )
      .join("");
  return (
    projectHTML +
    `        <br/>
        <div class="command">For more, visit my <a href="https://github.com/naifrehman" target="_blank">Github</a> profile.</div>`
  );
};

const getContacts = async () => {
  const contactMediums = await (await fetch("/api/contacts")).json();
  return contactMediums
    .map(
      (contact) => `<div style="display: flex; justify-content: space-between;">
      <p style="font-size: 15px">${contact.medium}</p>
      <a class="meaning" href="${contact.link}" target="_blank">${contact.username}</a>
    </div>`
    )
    .join("");
};

/**
 * Command helper utilities for the terminal interface.
 */
export const CONTENTS = {
  help: () =>
    COMMANDS.map(
      (command) => `<div style="display: flex; justify-content: space-between;">
        <p style="font-size: 15px">${command.command}</p>
        <p>${command.description}</p>
      </div>`
    ).join("") +
    `<br />
      <div class="command">Type one of the above to view. For eg. <span style="color: var(--secondary)">about</span></div>`,

  about: () =>
    `Hello! I'm Naif r, a passionate engineering student with keen interest in developing scalable software systems and exploring low-level programming. I enjoy working on problems that challenge me and help push my outside my comfort zone. I hope to contribute to the world of tech and make a positive impact on society.`,

  education: () =>
    `I am a second year Computer engineering student at <a href="https://www.queensu.ca/" target="_blank">Queen's University</a>.`,

  skills: () => `
    As a Computer Engineering student, I have good amount of exposure in low-level programming and hardware interfacing:<br />
    <div class="skill"><b>Systems Languages</b>:C++/C, Assembly (Nios-II, RISC-V)<br /></div>
    <div class="skill"><b>Hardware Description</b>: VHDL, Verilog<br /></div>
    <div class="skill"><b>Operating Systems</b>: Processes & Threads, Linux, Virtual Machines, Multithreading, Concurrency, Thread synchronization<br /></div>
    <div class="skill"><b>/Electronics/Embedded Tools</b>: Oscilloscopes, Logic Analyzers, Multimeters, Soldering, Function Generators<br /></div>
    <br />
    In software development, I work with modern technologies and cloud platforms:<br />
    <div class="skill"><b>Core Languages</b>: JavaScript, TypeScript, Python, Java, C and learning C++ and Ruby<br /></div>
    <div class="skill"><b>Backend Frameworks</b>: Node.js, Express, FastAPI, Crow<br /></div>
    <div class="skill"><b>Frontend Frameworks</b>: React, Vite<br /></div>
    <div class="skill"><b>Databases</b>: PostgreSQL, MySQL, SQLite, Redis<br /></div>
    <div class="skill"><b>Cloud & DevOps</b>: AWS (S3), Learning .... Docker, Kubernetes, CI/CD<br /></div>
    <div class="skill"><b>Web Servers & Performance</b>: Nginx, Apache, Load balancing, Caching strategies, CDN<br /></div>
  `,
  projects: getProjects,
  contact: getContacts,

  resume: () => {
    window.open("", "_blank");
    return "";
  },
  error: (input) =>
    `<div class="help-command">sh: Unknown command: ${input}</div><div class="help-command">See \`help\` for info`,
};

function getAge(dateString) {
  const today = new Date();
  const birthDate = new Date(dateString);

  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;

  return age;
}
