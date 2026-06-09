// components/ProjectGrid.tsx
import ProjectCard from "./ProjectCard";

interface Project {
  id: string;
  title: string;
  shortDescription: string;
  images: string[];
  completionDate: string;
}

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
