import { UserIcon, AcademicCapIcon, BriefcaseIcon, StarIcon, FolderIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

const icons = {
  "Personal Info": UserIcon,
  "Education": AcademicCapIcon,
  "Experience": BriefcaseIcon,
  "Skills": StarIcon,
  "Projects": FolderIcon,
  "Certifications": DocumentTextIcon,
};

export default function Sidebar({ active, setActive, sections }) {
  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <h1 className="text-xl font-bold mb-6 text-indigo-600">Resume Builder</h1>
      <nav className="space-y-2">
        {sections.map((sec) => {
          const Icon = icons[sec];
          return (
            <button
              key={sec}
              onClick={() => setActive(sec)}
              className={`flex items-center w-full px-3 py-2 rounded-md ${
                active === sec ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5 mr-2" />
              {sec}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
