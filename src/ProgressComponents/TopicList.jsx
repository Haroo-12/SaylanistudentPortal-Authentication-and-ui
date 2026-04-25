import { CheckCheck } from "lucide-react";

export default function TopicList({ topics }) {
  return (
    <ul className="flex flex-col divide-y divide-gray-50">
      {topics.map((topic) => (
        <li
          key={topic.id}
          className="flex items-center justify-between py-3"
        >
          {/* Left: icon + name */}
          <div className="flex items-center gap-3">
            <CheckCheck
              className={`w-4 h-4 ${
                topic.completed ? "text-green-500" : "text-gray-300"
              }`}
              strokeWidth={2.5}
            />
            <span
              className={`text-sm ${
                topic.completed
                  ? "text-gray-700 underline underline-offset-2 decoration-gray-300"
                  : "text-gray-400"
              }`}
            >
              {topic.name}
            </span>
          </div>

          {/* Right: status badge */}
          <span
            className={`text-[11px] font-semibold px-3 py-1 rounded-md border ${
              topic.completed
                ? "text-green-600 bg-green-50 border-green-200"
                : "text-gray-400 bg-gray-50 border-gray-200"
            }`}
          >
            {topic.completed ? "COMPLETED" : "PENDING"}
          </span>
        </li>
      ))}
    </ul>
  );
}