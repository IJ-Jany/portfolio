import project1 from '../assets/project1.jpg'
import project2 from '../assets/project2.jpg'
import project3 from '../assets/project3.jpg'

const projects = [
  {
    id: 1,
    name: "GreenPlate",
    image: project1, 
    techStack: ["React", "Framer Motion", "Vercel","Firebase", "Express.js"],
    description: "Food donation and sharing platform designed to connect donors and receivers to reduce food waste and help people in need.",
    liveLink: "https://greenplate-food.surge.sh",
    githubLink: "https://github.com/IJ-Jany/greenplate-client.git",
    challenges: "Implementing the backend to manage orders and ensure smooth data flow was challenging, but it taught me how to structure backend logic and work with databases.",
    improvements: "Add dark mode toggle, improve animations, and optimize loading speed.",
  },
  {
    id: 2,
    name: "Toytopia",
    image: project2,
    techStack: ["React", "Node.js", "Swiper", "Marquee", "Firebase"],
    description: "It is a fun, colorful and interactive kids toys website where users can explore different toys, view details, and enjoy a smooth shopping-like experience. ",
    liveLink: "https://borcelle-toy-shop.web.app/",
    githubLink: "https://github.com/IJ-Jany/toytopia.git",
    challenges: "Implementing Swiper for interactive sliders was tricky, but it helped me learn responsive design and smooth UI interactions in React.",
    improvements: "Add admin panel, product search and filter, and user authentication improvements.",
  },
  {
    id: 3,
    name: "GreenEarth",
    image: project3,
    techStack: ["React", "Tailwind CSS"],
    description: "minimal greenery-themed web experience where users can explore different plants",
    liveLink: " https://greenearth-82r.pages.dev/",
    githubLink: "https://github.com/IJ-Jany/green-earth.git",
    challenges: "Implement to structuring the project for scalability.",
    improvements: "Add notifications, task categories, and better UI/UX enhancements.",
  },
];

export default projects;

