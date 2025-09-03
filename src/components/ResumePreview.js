export default function ResumePreview({ resume, previewRef }) {
  return (
    <aside ref={previewRef} className="w-96 bg-white shadow-md p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold">{resume.personal.name}</h2>
      <p className="text-gray-600">{resume.personal.email} | {resume.personal.phone}</p>
      <p className="text-gray-600">{resume.personal.linkedin} | {resume.personal.portfolio}</p>
      
      <hr className="my-3"/>
      <h3 className="font-semibold">Education</h3>
      {resume.education.map((edu, i) => (
        <p key={i}>{edu.degree} - {edu.school} ({edu.year})</p>
      ))}

      <h3 className="font-semibold mt-3">Experience</h3>
      {resume.experience.map((exp, i) => (
        <p key={i}>{exp.role} at {exp.company} ({exp.period})</p>
      ))}

      <h3 className="font-semibold mt-3">Skills</h3>
      <ul className="flex flex-wrap gap-2">
        {resume.skills.map((s, i) => (
          <li key={i} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">{s}</li>
        ))}
      </ul>

      <h3 className="font-semibold mt-3">Projects</h3>
      {resume.projects.map((p, i) => (
        <p key={i}>{p.title} - {p.description}</p>
      ))}

      <h3 className="font-semibold mt-3">Certifications</h3>
      {resume.certifications.map((c, i) => (
        <p key={i}>{c.title} - {c.issuer}</p>
      ))}
    </aside>
  );
}
