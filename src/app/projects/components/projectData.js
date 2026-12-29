export const initialProjectsData = [
  {
    id: "1",
    title: "AI University & Career Recommendation System",
    description:
      "An AI-based system that recommends suitable universities and career paths based on a student's academic profile, interests and skills.",
    category: "AI & Data Science",
    featured: true,
    image: "/projects/career-ai.png",
    tags: ["Python", "Machine Learning", "Streamlit", "Pandas"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
  {
    id: "2",
    title: "Amazon Clone",
    description:
      "Frontend e-commerce interface developed using HTML and CSS. The project focuses on building a responsive and visually appealing shopping platform.",
    category: "Web Development",
    image: "/projects/amazon-clone.png",
    tags: ["HTML", "CSS", "Responsive Design"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
  {
    id: "3",
    title: "Stone Paper Scissors",
    description:
      "An interactive browser-based game built using HTML, CSS and JavaScript. Features a simple and clean UI with score tracking.",
    category: "Games",
    image: "/projects/rps-game.png",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
  {
    id: "4",
    title: "Student Performance Analysis",
    description:
      "A data analysis project that visualizes student performance using Python libraries like Pandas, Matplotlib and Seaborn.",
    category: "AI & Data Science",
    image: "/projects/student-analysis.png",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
  {
    id: "5",
    title: "Personal Blog Website",
    description:
      "A responsive blog website built using Next.js and Tailwind CSS. Includes dynamic routing, blog listing and a clean UI.",
    category: "Web Development",
    image: "/projects/blog.png",
    tags: ["Next.js", "Tailwind CSS", "React"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
  {
    id: "6",
    title: "To-Do List App",
    description:
      "A simple and responsive to-do list application built using React. Allows users to add, delete and mark tasks as completed.",
    category: "Web Development",
    image: "/projects/todo-app.png",
    tags: ["React", "CSS", "JavaScript"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
  },
];

export const categories = [
  "All",
  "Web Development",
  "AI & Data Science",
  "Games",
  "Others",
];

export const emptyProject = {
  title: "",
  description: "",
  category: "Web Development",
  featured: false,
  image: "",
  tags: "",
  githubUrl: "",
  liveUrl: "",
};
