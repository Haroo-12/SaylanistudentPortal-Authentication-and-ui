    import { Clock, ChevronUp, ChevronDown } from "lucide-react";
import TopicList from "./TopicList";
import { CircularProgress } from "./CircularProgress";
import { useState } from "react";
export default function ModuleAccordion() {

const modules = [
  {
    id: 1,
    title: "Web Designing Module",
    completedTopics: 12,
    totalTopics: 15,
    progress: 80,
    topics: [
      { id: 1, name: "Html 5", completed: true },
      { id: 2, name: "Css3", completed: true },
      { id: 3, name: "CSS Variables", completed: true },
      { id: 4, name: "CSS Animations", completed: true },
      { id: 5, name: "Media queries", completed: true },
      { id: 6, name: "Flex box", completed: true },
      { id: 7, name: "CSS Grid", completed: true },
      { id: 8, name: "Responsive Design", completed: true },
      { id: 9, name: "Bootstrap 5", completed: true },
      { id: 10, name: "Tailwind CSS", completed: true },
      { id: 11, name: "SASS/SCSS", completed: true },
      { id: 12, name: "CSS Frameworks", completed: true },
      { id: 13, name: "UI/UX Basics", completed: false },
      { id: 14, name: "Figma Basics", completed: false },
      { id: 15, name: "Design Systems", completed: false },
    ],
  },
  {
    id: 2,
    title: "JavaScript Module",
    completedTopics: 8,
    totalTopics: 12,
    progress: 67,
    topics: [
      { id: 1, name: "JS Basics", completed: true },
      { id: 2, name: "DOM Manipulation", completed: true },
      { id: 3, name: "Events", completed: true },
      { id: 4, name: "ES6 Features", completed: true },
      { id: 5, name: "Promises & Async", completed: true },
      { id: 6, name: "Fetch API", completed: true },
      { id: 7, name: "Local Storage", completed: true },
      { id: 8, name: "Error Handling", completed: true },
      { id: 9, name: "Modules", completed: false },
      { id: 10, name: "TypeScript Basics", completed: false },
      { id: 11, name: "Testing with Jest", completed: false },
      { id: 12, name: "Design Patterns", completed: false },
    ],
  },
  {
    id: 3,
    title: "React Module",
    completedTopics: 3,
    totalTopics: 10,
    progress: 30,
    topics: [
      { id: 1, name: "React Basics", completed: true },
      { id: 2, name: "JSX", completed: true },
      { id: 3, name: "Components & Props", completed: true },
      { id: 4, name: "State & Hooks", completed: false },
      { id: 5, name: "useEffect", completed: false },
      { id: 6, name: "Context API", completed: false },
      { id: 7, name: "React Router", completed: false },
      { id: 8, name: "Redux Toolkit", completed: false },
      { id: 9, name: "React Query", completed: false },
      { id: 10, name: "Next.js Basics", completed: false },
    ],
  },
];
  const [openId, setOpenId] = useState(1);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div className="flex flex-col gap-3 min-h-screen">
      {modules.map((module) => {
        const isOpen = openId === module.id;
        return (
          <div
            key={module.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            {/* Header */}
            <button
              onClick={() => toggle(module.id)}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-500" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">{module.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Topics: {module.completedTopics}/{module.totalTopics}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CircularProgress percentage={module.progress} />
                {isOpen
                  ? <ChevronUp className="w-4 h-4 text-gray-400" />
                  : <ChevronDown className="w-4 h-4 text-gray-400" />
                }
              </div>
            </button>

            {/* Dropdown Body */}
            {isOpen && (
              <div className="border-t border-gray-100 px-5 py-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Topics in {module.title}:
                </p>
                <TopicList topics={module.topics} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}