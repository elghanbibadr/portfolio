import { IconType } from "react-icons";

import {
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";
import { SiOpenai,SiClaude, SiUpwork, SiPython, SiN8N, SiDocker, } from "react-icons/si"; // OpenAI logo
import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
} from "react-icons/pi";

import {
  SiJavascript,
  SiNextdotjs,
  SiFigma,
  SiSupabase,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiNodedotjs,
  
  SiMongodb,
  SiFastapi,
  SiGooglegemini,
  SiPostgresql,
  SiLinux,
  SiGit,
  SiGithub,
  SiVercel,
 
} from "react-icons/si";

import {
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaX,
  FaThreads,
  FaXTwitter,
  FaFacebook,
  FaPinterest,
  FaWhatsapp,
  FaReddit,
  FaTelegram,
  FaRobot,
  FaBrain,
  FaDatabase,
  FaCodeBranch,
  FaMagnifyingGlass,
} from "react-icons/fa6";

import { DiAws } from "react-icons/di";

export const iconLibrary: Record<string, IconType> = {
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  git:SiGit,
  grid: PiGridFourDuotone,
  mail: HiEnvelope, // Fixed: using HiEnvelope instead of undefined 'mail'
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  upwork: SiUpwork,
  typescript: SiTypescript,
  openai: SiOpenai,
  claud: SiClaude,
  tailwind: SiTailwindcss,
  react: SiReact,
  mongodb: SiMongodb,
  laravel: SiLaravel,
  sql: SiMysql,
  php: SiPhp,
  nodejs: SiNodedotjs,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,

  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  python:SiPython,
  docker:SiDocker,
  aws:DiAws,
  linux:SiLinux,
  vercel:SiVercel,
  n8n:SiN8N,
  gemini:SiGooglegemini,
  fastapi:SiFastapi
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
