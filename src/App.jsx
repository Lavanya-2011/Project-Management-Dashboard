import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard.jsx";
import ProjectForm from "./components/ProjectForm.jsx";
import ProjectList from "./components/ProjectList.jsx";

const App = () => {
  const [projects, setProjects] = useState([]);

  // Load projects from localStorage or preload sample projects
  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects"));
    if (storedProjects && storedProjects.length > 0) {
      setProjects(storedProjects);
    } else {
      // Preload sample projects
      const sampleProjects = [
        { id: 1, name: "Web Development Dashboard", progress: 40, status: "Ongoing" },
        { id: 2, name: "Portfolio Website", progress: 0, status: "Pending" },
        { id: 3, name: "Task Manager App", progress: 100, status: "Completed" },
      ];
      setProjects(sampleProjects);
      localStorage.setItem("projects", JSON.stringify(sampleProjects));
    }
  }, []);

  // Save projects to localStorage
  const saveProjects = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem("projects", JSON.stringify(updatedProjects));
  };

  return (
    <div className="container">
      <h1>📊 Project Management Dashboard</h1>
      <Dashboard projects={projects} />
      <ProjectForm projects={projects} saveProjects={saveProjects} />
      <ProjectList projects={projects} saveProjects={saveProjects} />
    </div>
  );
};

export default App;
