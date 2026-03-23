import React, { useState, useMemo } from "react";

/**
 * Iconos SVG definidos localmente para evitar dependencias externas.
 */
const Icons = {
  Plus: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Trash: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  CheckCircle: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#10b981"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  Circle: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#cbd5e1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"></circle>
    </svg>
  ),
  Project: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="3" y1="9" x2="21" y2="9"></line>
      <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>
  ),
};

export default function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Desarrollo de App nativa",
      description:
        "Migración de estilos Tailwind a CSS estándar para mayor control.",
      tasks: [
        { id: 101, text: "Escribir selectores CSS", completed: true },
        { id: 102, text: "Probar diseño responsivo", completed: false },
      ],
      createdAt: new Date().toLocaleDateString(),
    },
  ]);

  const [activeProjectId, setActiveProjectId] = useState(
    projects[0]?.id || null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");
  const [newTaskText, setNewTaskText] = useState("");

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId),
    [projects, activeProjectId]
  );

  const calculateProgress = (project) => {
    if (!project || !project.tasks || project.tasks.length === 0) return 0;
    const completed = project.tasks.filter((t) => t.completed).length;
    return Math.round((completed / project.tasks.length) * 100);
  };

  const addProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const newProj = {
      id: Date.now(),
      name: newProjectName,
      description: newProjectDesc,
      tasks: [],
      createdAt: new Date().toLocaleDateString(),
    };
    setProjects([...projects, newProj]);
    setActiveProjectId(newProj.id);
    setIsModalOpen(false);
    setNewProjectName("");
    setNewProjectDesc("");
  };

  const deleteProject = (id) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    if (activeProjectId === id) setActiveProjectId(updated[0]?.id || null);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim() || !activeProjectId) return;
    setProjects(
      projects.map((p) =>
        p.id === activeProjectId
          ? {
              ...p,
              tasks: [
                ...p.tasks,
                { id: Date.now(), text: newTaskText, completed: false },
              ],
            }
          : p
      )
    );
    setNewTaskText("");
  };

  const toggleTask = (taskId) => {
    setProjects(
      projects.map((p) =>
        p.id === activeProjectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
              ),
            }
          : p
      )
    );
  };

  const deleteTask = (taskId) => {
    setProjects(
      projects.map((p) =>
        p.id === activeProjectId
          ? {
              ...p,
              tasks: p.tasks.filter((t) => t.id !== taskId),
            }
          : p
      )
    );
  };

  return (
    <div className="app-container">
      <style>{`
        :root {
          --primary: #4f46e5;
          --primary-hover: #4338ca;
          --bg-main: #f8fafc;
          --bg-sidebar: #ffffff;
          --text-main: #1e293b;
          --text-muted: #64748b;
          --border: #e2e8f0;
          --white: #ffffff;
          --danger: #ef4444;
          --success: #10b981;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .app-container {
          display: flex;
          min-height: 100 screen;
          font-family: 'Inter', -apple-system, sans-serif;
          background-color: var(--bg-main);
          color: var(--text-main);
        }

        /* Sidebar */
        .sidebar {
          width: 300px;
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          height: 100vh;
          position: sticky;
          top: 0;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
          font-weight: 800;
          font-size: 1.25rem;
          color: var(--primary);
        }

        .btn-new-project {
          width: 100%;
          padding: 0.75rem;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          transition: all 0.2s;
        }

        .btn-new-project:hover { background: var(--primary-hover); transform: translateY(-1px); }

        .project-list { list-style: none; overflow-y: auto; flex: 1; }

        .project-item {
          padding: 0.75rem 1rem;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
          transition: 0.2s;
          color: var(--text-muted);
        }

        .project-item:hover { background: #f1f5f9; }
        .project-item.active { background: #eef2ff; color: var(--primary); font-weight: 600; }

        /* Main */
        .main-content {
          flex: 1;
          padding: 3rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
        }

        .title-section h2 { font-size: 2.5rem; font-weight: 900; margin-bottom: 0.5rem; }
        .description { color: var(--text-muted); line-height: 1.6; }

        .progress-card {
          background: white;
          padding: 1.5rem;
          border-radius: 20px;
          border: 1px solid var(--border);
          text-align: center;
          min-width: 140px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
        }

        .progress-label { font-size: 0.7rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .progress-value { display: block; font-size: 2rem; font-weight: 900; color: var(--primary); }

        /* Tasks */
        .task-input-group {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .task-input {
          flex: 1;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          border: 2px solid var(--border);
          outline: none;
          font-size: 1rem;
          transition: border-color 0.2s;
        }

        .task-input:focus { border-color: var(--primary); }

        .btn-add-task {
          padding: 0 1.5rem;
          background: var(--text-main);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .task-list { display: grid; gap: 0.75rem; }

        .task-card {
          background: white;
          padding: 1rem 1.25rem;
          border-radius: 16px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: 0.2s;
        }

        .task-card:hover { border-color: #cbd5e1; transform: translateX(4px); }
        .task-card.completed { opacity: 0.7; background: #f8fafc; }

        .task-info { display: flex; align-items: center; gap: 1rem; cursor: pointer; }
        .task-text.completed { text-decoration: line-through; color: var(--text-muted); }

        .btn-delete { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.5rem; border-radius: 8px; }
        .btn-delete:hover { color: var(--danger); background: #fee2e2; }

        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }

        .modal-content {
          background: white;
          width: 90%;
          max-width: 450px;
          padding: 2.5rem;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
        }

        .form-group { margin-bottom: 1.25rem; }
        .form-group label { display: block; font-size: 0.75rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-muted); }

        .modal-input, .modal-textarea {
          width: 100%;
          padding: 0.85rem;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-main);
          font-size: 1rem;
        }

        .modal-actions { display: flex; gap: 1rem; margin-top: 1.5rem; }
        .btn-cancel { flex: 1; padding: 0.85rem; border: none; background: none; font-weight: 600; cursor: pointer; color: var(--text-muted); }
        .btn-confirm { flex: 1; padding: 0.85rem; border: none; background: var(--primary); color: white; border-radius: 10px; font-weight: 600; cursor: pointer; }

        @media (max-width: 768px) {
          .app-container { flex-direction: column; }
          .sidebar { width: 100%; height: auto; position: relative; }
          .main-content { padding: 1.5rem; }
        }
      `}</style>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <Icons.Project />
          <span>Project Lite</span>
        </div>

        <button
          className="btn-new-project"
          onClick={() => setIsModalOpen(true)}
        >
          <Icons.Plus />
          Nuevo Proyecto
        </button>

        <ul className="project-list">
          {projects.map((p) => (
            <li
              key={p.id}
              className={`project-item ${
                activeProjectId === p.id ? "active" : ""
              }`}
              onClick={() => setActiveProjectId(p.id)}
            >
              <span>{p.name}</span>
              <button
                className="btn-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProject(p.id);
                }}
              >
                <Icons.Trash />
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeProject ? (
          <div>
            <header className="header">
              <div className="title-section">
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    marginBottom: "0.5rem",
                  }}
                ></p>
                <h2>{activeProject.name}</h2>
                <p className="description">{activeProject.description}</p>
              </div>
              <div className="progress-card">
                <span className="progress-label">Progreso</span>
                <span className="progress-value">
                  {calculateProgress(activeProject)}%
                </span>
              </div>
            </header>

            <form className="task-input-group" onSubmit={addTask}>
              <input
                className="task-input"
                type="text"
                placeholder="¿Qué sigue?"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
              />
              <button
                className="btn-add-task"
                type="submit"
                disabled={!newTaskText.trim()}
              >
                Añadir
              </button>
            </form>

            <div className="task-list">
              {activeProject.tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-card ${task.completed ? "completed" : ""}`}
                >
                  <div
                    className="task-info"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? <Icons.CheckCircle /> : <Icons.Circle />}
                    <span
                      className={`task-text ${
                        task.completed ? "completed" : ""
                      }`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Icons.Trash />
                  </button>
                </div>
              ))}
              {activeProject.tasks.length === 0 && (
                <p
                  style={{
                    textAlign: "center",
                    padding: "3rem",
                    color: "var(--text-muted)",
                    fontStyle: "italic",
                  }}
                >
                  No hay tareas pendientes.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", marginTop: "10rem" }}>
            <h2 style={{ color: "#cbd5e1", fontSize: "2rem" }}>
              Selecciona un proyecto
            </h2>
          </div>
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3
              style={{
                marginBottom: "1.5rem",
                fontSize: "1.5rem",
                fontWeight: 900,
              }}
            >
              Nuevo Proyecto
            </h3>
            <form onSubmit={addProject}>
              <div className="form-group">
                <label>NOMBRE</label>
                <input
                  className="modal-input"
                  autoFocus
                  required
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>DESCRIPCIÓN</label>
                <textarea
                  className="modal-textarea"
                  rows="3"
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  className="btn-cancel"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancelar
                </button>
                <button className="btn-confirm" type="submit">
                  Crear Proyecto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
