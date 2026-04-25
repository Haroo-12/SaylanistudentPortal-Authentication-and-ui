import { Eye } from "lucide-react";

const quizzes = [
  {
    id: 1,
    module: "Front-End Development",
    title: "CSS Quiz",
    questions: 40,
    attempts: { done: 0, total: 3 },
    score: 27,
    percentage: 68,
    status: "FAILED",
    info: "--",
    completed: true,
  },

];

function StatusBadge({ status }) {
  const styles =
    status === "PASSED"
      ? "text-green-600 bg-green-50 border-green-300"
      : "text-red-500 bg-red-50 border-red-300";
  return (
    <span className={`text-[11px] font-semibold px-3 py-1 rounded-md border ${styles}`}>
      {status}
    </span>
  );
}

function AttemptsBadge({ done, total }) {
  const hasFailed = done === 0;
  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-md ${
        hasFailed
          ? "text-red-500 bg-red-50 border border-red-200"
          : "text-gray-600 bg-gray-100 border border-gray-200"
      }`}
    >
      {done} / {total}
    </span>
  );
}

function ActionButton({ completed }) {
  return (
    <button
      className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors ${
        completed
          ? "bg-indigo-200 text-indigo-600 hover:bg-indigo-300"
          : "bg-indigo-500 text-white hover:bg-indigo-600"
      }`}
    >
      {completed ? "Completed" : "Start"}
    </button>
  );
}

export default function QuizTable() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* ── DESKTOP TABLE (md+) ── */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {["Module", "Title", "Questions", "Attempts", "Score", "Percentage", "Status", "info", "Action"].map(
                  (col) => (
                    <th
                      key={col}
                      className="text-left text-gray-400 font-medium px-5 py-4 whitespace-nowrap"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {quizzes.map((q) => (
                <tr
                  key={q.id}
                  className="border-b border-gray-50 last:border-none hover:bg-gray-50 transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-gray-800">{q.module}</td>
                  <td className="px-5 py-4 text-gray-600">{q.title}</td>

                  {/* Questions badge */}
                  <td className="px-5 py-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                      {q.questions}
                    </span>
                  </td>

                  {/* Attempts badge */}
                  <td className="px-5 py-4">
                    <AttemptsBadge done={q.attempts.done} total={q.attempts.total} />
                  </td>

                  <td className="px-5 py-4 text-gray-600">{q.score}</td>
                  <td className="px-5 py-4 text-gray-600">{q.percentage}%</td>

                  {/* Status badge */}
                  <td className="px-5 py-4">
                    <StatusBadge status={q.status} />
                  </td>

                  <td className="px-5 py-4 text-gray-400">{q.info}</td>

                  {/* Action button */}
                  <td className="px-5 py-4">
                    <ActionButton completed={q.completed} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── MOBILE CARDS (below md) ── */}
        <div className="md:hidden divide-y divide-gray-100">
          {quizzes.map((q) => (
            <div key={q.id} className="p-4 flex flex-col gap-3">

              {/* Top: module + action */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{q.module}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{q.title}</p>
                </div>
                <ActionButton completed={q.completed} />
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                <span>❓ <strong>{q.questions}</strong> Qs</span>
                <span>🔄 <strong>{q.attempts.done}/{q.attempts.total}</strong> Attempts</span>
                <span>🎯 Score: <strong>{q.score}</strong></span>
                <span>📊 <strong>{q.percentage}%</strong></span>
              </div>

              {/* Status */}
              <div className="flex items-center gap-2">
                <StatusBadge status={q.status} />
                <span className="text-xs text-gray-400">{q.info}</span>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <p className="text-center text-sm text-gray-400">
        Contact your instructor if you have any issues accessing your quizzes.
      </p>
    </div>
  );
}