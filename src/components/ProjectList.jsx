import ProjectCard from "./ProjectCard.jsx";

const ProjectList = ({ projects, saveProjects }) => {
  return (
    <div>
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          projects={projects}
          saveProjects={saveProjects}
        />
      ))}
    </div>
  );
};

export default ProjectList;
