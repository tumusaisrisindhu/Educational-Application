import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiOpenjdk,
  SiPython,
  SiDjango,
  SiSpringboot,
  SiSqlite,
  SiMongodb,
  SiGithub,
  SiDocker,
  SiC,
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import { LuNetwork } from 'react-icons/lu'

const icons = {
  html: SiHtml5,
  css: FaCss3Alt,
  javascript: SiJavascript,
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  'tailwind-css': SiTailwindcss,
  bootstrap: SiBootstrap,
  nodejs: SiNodedotjs,
  expressjs: SiExpress,
  java: SiOpenjdk,
  python: SiPython,
  django: SiDjango,
  'spring-boot': SiSpringboot,
  sql: SiSqlite,
  mongodb: SiMongodb,
  'git-and-github': SiGithub,
  'rest-api': LuNetwork,
  docker: SiDocker,
  'c-programming': SiC,
}
// CONCEPT: Props Destructuring
// Read the course supplied by a card or detail page from the props object.
export default function Technology({ course }) {
  // CONCEPT: Nullish Coalescing
  // Choose a fallback icon when the course identifier has no mapped component.
  const Icon = icons[course.icon] ?? LuNetwork
  // CONCEPT: JSX
  // Render the chosen component as an icon hidden from assistive technology.
  return <Icon aria-hidden="true" />
}
