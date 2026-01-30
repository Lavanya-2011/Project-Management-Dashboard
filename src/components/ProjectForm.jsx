import { useState } from "react";

const ProjectForm = ({ projects, saveProjects }) => {
  const [name, setName] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name) return;
    const newProject = {
      id: Date.now(),
      name,
      progress: 0,
      status: "Pending",
    };
    const updated = [...projects, newProject];
    saveProjects(updated);
    setName("");
  };

  return (
    <form className="form" onSubmit={handleAdd}>
      <input
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button>Add Project</button>
    </form>
  );
};

export default ProjectForm;
