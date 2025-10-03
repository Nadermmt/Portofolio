import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaNodeJs,
  FaReact,
  FaGitAlt,
  FaAws,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiTypescript,
} from "react-icons/si";

export type IconName =
  | "github"
  | "linkedin"
  | "email"
  | "nextjs"
  | "mongodb"
  | "postgresql"
  | "docker"
  | "typescript"
  | "react"
  | "nodejs"
  | "python"
  | "aws"
  | "git";

interface IconProps {
  name: IconName;
  size: number;
}

const Icon = ({ name, size }: IconProps): React.ReactNode => {
  switch (name) {
    case "github":
      return <FaGithub size={size} />;
    case "linkedin":
      return <FaLinkedin size={size} />;
    case "email":
      return <FaEnvelope size={size} />;
    case "nextjs":
      return <SiNextdotjs size={size} />;
    case "mongodb":
      return <SiMongodb size={size} />;
    case "postgresql":
      return <SiPostgresql size={size} />;
    case "docker":
      return <SiDocker size={size} />;
    case "typescript":
      return <SiTypescript size={size} />;
    case "react":
      return <FaReact size={size} />;
    case "nodejs":
      return <FaNodeJs size={size} />;
    case "python":
      return <FaPython size={size} />;
    case "aws":
      return <FaAws size={size} />;
    case "git":
      return <FaGitAlt size={size} />;
  }
};

export default Icon;
