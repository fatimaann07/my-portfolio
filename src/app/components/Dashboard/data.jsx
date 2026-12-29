import { Brain } from "lucide-react";
import { Heart } from "lucide-react";
import { Code2Icon } from "lucide-react";
import {
  FaPython,
  FaReact,
  FaJava,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiTailwindcss,
} from "react-icons/si";



export const skills = [
  {
    icon: FaPython,
    title: "Python",
    color: "#3776AB",
  },
  {
    icon: FaReact,
    title: "React",
    color: "#61DAFB",
  },
  {
    icon: FaJava,
    title: "Java",
    color: "#ED8B00",
  },
  {
    icon: FaJs,
    title: "JavaScript",
    color: "#F7DF1E",
  },
];

export const skills2 = [
  {
    icon: FaHtml5,
    title: "HTML",
    color: "#E34F26",
  },
  {
    icon: FaCss3Alt,
    title: "CSS",
    color: "#1572B6",
  },
  {
    icon: SiTailwindcss,
    title: "Tailwind ",
    color: "#06B6D4",
  },
  {
    icon: FaGitAlt,
    title: "Git",
    color: "#F05032",
  },
];


export const about=[{
    icon: Code2Icon,
    title: "Problem Solver",
    discription: "I like solving problems and learning new things."
},
{
    icon: Brain,
    title: "Quick Learner",
    discription: "I adapt quickly to new technologies and tools."
},
{
    icon: Heart,
    title: "Team player",
    discription: "I enjoy collaborating and sharing ideas."
}]