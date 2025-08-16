
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
}

export interface Skill {
  name: string;
}

export interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}
