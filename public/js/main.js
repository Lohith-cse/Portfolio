// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navItems.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent2)' : '';
  });
});

// Fade-up on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Load projects from API
async function loadProjects() {
  const grid = document.getElementById('projects-grid');
  try {
    const res = await fetch('/api/projects');
    const projects = await res.json();
    if (!projects.length) { grid.innerHTML = '<p class="projects-loading">No projects found.</p>'; return; }

    const icons = ['🚀', '☕', '🎌', '🎓', '🤖'];
    grid.innerHTML = projects.map((p, i) => `
      <div class="project-card fade-up" style="transition-delay:${i * 0.1}s">
        <div class="project-header">
          <span class="project-icon">${icons[i] || '💡'}</span>
          <div class="project-links">
            ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" title="GitHub">⌥</a>` : ''}
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" title="Live Demo">↗</a>` : ''}
          </div>
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tech-tags">${p.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  } catch {
    grid.innerHTML = '<p class="projects-loading">Could not load projects.</p>';
  }
}
loadProjects();

// Contact form
document.getElementById('contact-form').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  const [name, email, subject, message] = [...e.target.querySelectorAll('input, textarea')].map(el => el.value);
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = await res.json();
    if (data.success) {
      msg.style.color = 'var(--accent2)';
      msg.textContent = '✓ Message sent! I\'ll get back to you soon.';
      e.target.reset();
    } else {
      msg.style.color = 'red';
      msg.textContent = data.error || 'Something went wrong.';
    }
  } catch {
    msg.style.color = 'red';
    msg.textContent = 'Network error. Please try again.';
  }
  setTimeout(() => msg.textContent = '', 4000);
});

// Typed effect for hero subtitle
const roles = ['Full Stack Developer', 'SaaS Builder', 'React Enthusiast', 'Problem Solver'];
let ri = 0, ci = 0, deleting = false;
const typed = document.getElementById('typed');
function type() {
  const word = roles[ri];
  typed.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
  if (!deleting && ci === word.length) { setTimeout(() => deleting = true, 1800); }
  else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, deleting ? 60 : 100);
}
type();
