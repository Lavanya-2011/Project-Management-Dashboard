import { useState } from "react";

const ProjectCard = ({ project, projects, saveProjects }) => {
  const [edit, setEdit] = useState(false);
  const [progress, setProgress] = useState(project.progress);

  const handleUpdate = () => {
    const status =
      progress === 100 ? "Completed" : progress > 0 ? "Ongoing" : "Pending";
    const updated = projects.map((p) =>
      p.id === project.id ? { ...p, progress, status } : p
    );
    saveProjects(updated);
    setEdit(false);
  };

  const handleDelete = () => {
    const updated = projects.filter((p) => p.id !== project.id);
    saveProjects(updated);
  };

  return (
    <div className="project-card">
      <h3>{project.name}</h3>
      <p>Status: {project.status}</p>
      <div className="progress-bar">
        <div style={{ width: `${project.progress}%` }}>{project.progress}%</div>
      </div>
      {edit && (
        <div>
          <input
            type="number"
            value={progress}
            min="0"
            max="100"
            onChange={(e) => setProgress(Number(e.target.value))}
          />
          <button onClick={handleUpdate}>Update</button>
        </div>
      )}
      <button onClick={() => setEdit(!edit)}>{edit ? "Cancel" : "Edit"}</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default ProjectCard;
