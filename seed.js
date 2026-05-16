require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: "SaaS Portfolio Builder",
    description: "A modern SaaS platform where users can create and customize professional portfolios with drag-and-drop sections and responsive templates.",
    techStack: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "JWT"],
    liveUrl: "https://your-live-demo-link.com",
    githubUrl: "https://github.com/yourusername/portfolio-builder",
    order: 1
  },
  {
    title: "Cafe Business Website",
    description: "A responsive business website built for local cafes to showcase menus, contact details, and online ordering functionality.",
    techStack: ["HTML", "CSS", "JavaScript", "Firebase"],
    liveUrl: "https://your-cafe-demo-link.com",
    githubUrl: "https://github.com/yourusername/cafe-website",
    order: 2
  },
  {
    title: "Anime Streaming UI Clone",
    description: "A modern anime streaming platform UI inspired by leading streaming websites with responsive layouts and smooth animations.",
    techStack: ["React", "Tailwind CSS"],
    liveUrl: "https://your-anime-ui-demo.com",
    githubUrl: "https://github.com/yourusername/anime-ui",
    order: 3
  },
  {
    title: "Student Management System",
    description: "A web application for managing student records, attendance, and academic details with secure authentication.",
    techStack: ["Python", "Flask", "MySQL"],
    liveUrl: null,
    githubUrl: "https://github.com/yourusername/student-management-system",
    order: 4
  },
  {
    title: "AI Resume Generator",
    description: "An AI-powered tool that generates professional resumes using customizable templates and export functionality.",
    techStack: ["React", "Node.js", "OpenAI API"],
    liveUrl: "https://your-resume-generator.com",
    githubUrl: "https://github.com/yourusername/ai-resume-generator",
    order: 5
  }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log('Projects seeded successfully!');
  process.exit();
}).catch(err => { console.error(err); process.exit(1); });
