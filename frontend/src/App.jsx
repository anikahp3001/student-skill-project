import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/projects";

function App() {
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    technologies: "",
    githubLink: "",
    liveLink: "",
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.technologies) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        alert("Project updated successfully.");
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        alert("Project added successfully.");
      }

      resetForm();
      fetchProjects();
    } catch (error) {
      alert("Operation failed.");
    }
  };

  const editProject = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies,
      githubLink: project.githubLink || "",
      liveLink: project.liveLink || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      fetchProjects();
    } catch (error) {
      alert("Failed to delete project.");
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setForm({
      title: "",
      description: "",
      technologies: "",
      githubLink: "",
      liveLink: "",
    });
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <h1>Student Skill & Project Tracker</h1>

          <p>
            Manage your projects and showcase your skills
          </p>
        </div>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editingId ? "Update Project" : "Add New Project"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Project title"
              value={form.title}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Project description"
              value={form.description}
              onChange={handleChange}
              rows="4"
            />

            <input
              type="text"
              name="technologies"
              placeholder="Technologies used"
              value={form.technologies}
              onChange={handleChange}
            />

            <input
              type="url"
              name="githubLink"
              placeholder="GitHub link"
              value={form.githubLink}
              onChange={handleChange}
            />

            <input
              type="url"
              name="liveLink"
              placeholder="Live project link"
              value={form.liveLink}
              onChange={handleChange}
            />

            <div className="form-buttons">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Project" : "Add Project"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="projects-section">
          <h2>My Projects</h2>

          {projects.length === 0 ? (
            <div className="empty">
              <p>No projects added yet.</p>
            </div>
          ) : (
            <div className="project-grid">
              {projects.map((project) => (
                <div className="project-card" key={project._id}>
                  <h3>{project.title}</h3>

                  <p className="description">
                    {project.description}
                  </p>

                  <div className="tech">
                    <strong>Technologies:</strong>
                    <span>{project.technologies}</span>
                  </div>

                  <div className="links">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                      </a>
                    )}

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Project
                      </a>
                    )}
                  </div>

                  <div className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => editProject(project)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProject(project._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 Student Skill & Project Tracker</p>
      </footer>
    </div>
  );
}

export default App;