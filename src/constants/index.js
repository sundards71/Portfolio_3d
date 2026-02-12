import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  tripguide,
  threejs,
  oraniumtech,
  weather,
  calculator
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Responsive Design",
    icon: backend,
  },
  {
    title: "API Integration",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "git",
    icon: git,
  }
];

const experiences = [
  {
    title: "Full Stack Development",
    company_name: "Oranium Tech",
    icon: oraniumtech,
    iconBg: "#383E56",
    date: "4 months",
    points: [
      "HTML, CSS, JavaScript",
      "React.js",
      "Python & Django",
      "MySQL",
    ]
  }
];



const projects = [
  {
    name: "Weather Application",
    description:
      "A responsive weather application built using React that fetches real-time weather data from the OpenWeather API. Users can search for any city worldwide to view current temperature, weather conditions, humidity, and wind speed with a clean and intuitive UI.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "openweatherapi",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
       {
        name: "css",
        color: "blue-text-gradient",
      },
    ],
    image: weather,
    source_code_link: "https://weather-app-zw2b.vercel.app/",
  },
  {
    name: "Ai Calculator",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "green-text-gradient",
      },
      {
        name: "OpenAIAPI",
        color: "pink-text-gradient",
      },
       {
        name: "CSS",
        color: "green-text-gradient",
      },
    ],
    image: calculator,
    source_code_link: "https://calculator-pi-blush-15.vercel.app/",
  },
];

export { services, technologies, experiences, projects };
