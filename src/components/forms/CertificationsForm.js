export default function CertificationsForm({ resume, setResume }) {
  const addCertification = () => {
    setResume({
      ...resume,
      certifications: [...resume.certifications, { title: "", issuer: "" }],
    });
  };

  const updateCertification = (i, field, value) => {
    const updated = [...resume.certifications];
    updated[i][field] = value;
    setResume({ ...resume, certifications: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Certifications</h2>
      {resume.certifications.map((cert, i) => (
        <div key={i} className="space-y-2 mb-4 border p-3 rounded">
          <input
            type="text"
            placeholder="Certification Title"
            className="w-full p-2 border rounded"
            value={cert.title}
            onChange={(e) => updateCertification(i, "title", e.target.value)}
          />
          <input
            type="text"
            placeholder="Issuer"
            className="w-full p-2 border rounded"
            value={cert.issuer}
            onChange={(e) => updateCertification(i, "issuer", e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addCertification}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        + Add Certification
      </button>
    </div>
  );
}
