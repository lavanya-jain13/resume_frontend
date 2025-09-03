export default function ProjectsForm({ resume, setResume }) {
  const addProject = () => {
    setResume({
      ...resume,
      projects: [...resume.projects, { title: "", description: "" }],
    });
  };

  const updateProject = (i, field, value) => {
    const updated = [...resume.projects];
    updated[i][field] = value;
    setResume({ ...resume, projects: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Projects</h2>
      {resume.projects.map((proj, i) => (
        <div key={i} className="space-y-2 mb-4 border p-3 rounded">
          <input
            type="text"
            placeholder="Project Title"
            className="w-full p-2 border rounded"
            value={proj.title}
            onChange={(e) => updateProject(i, "title", e.target.value)}
          />
          <textarea
            placeholder="Description"
            className="w-full p-2 border rounded"
            value={proj.description}
            onChange={(e) => updateProject(i, "description", e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addProject}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        + Add Project
      </button>
    </div>
  );
}
