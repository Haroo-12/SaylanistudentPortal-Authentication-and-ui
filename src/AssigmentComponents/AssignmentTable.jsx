import { Eye, Upload, Pencil } from "lucide-react";

const assignments = [
  { id: 1, name: "Tailwind Task 1", course: "Modern Web Application Development", dueDate: "April 17, 2026", status: "NOT SUBMITTED" },
  { id: 2, name: "TS # 02", course: "Modern Web Application Development", dueDate: "January 21, 2026", status: "NOT SUBMITTED" },
  { id: 3, name: "JS # 19 (Class Task)", course: "Modern Web Application Development", dueDate: "December 28, 2025", status: "NOT SUBMITTED" },
  { id: 4, name: "JS # 12", course: "Modern Web Application Development", dueDate: "December 10, 2025", status: "NOT SUBMITTED" },
  { id: 5, name: "JS # 6", course: "Modern Web Application Development", dueDate: "December 7, 2025", status: "NOT SUBMITTED" },
  { id: 6, name: "JS # 5", course: "Modern Web Application Development", dueDate: "December 2, 2025", status: "NOT SUBMITTED" },
   { id: 1, name: "Tailwind Task 1", course: "Modern Web Application Development", dueDate: "April 17, 2026", status: "NOT SUBMITTED" },
  { id: 2, name: "TS # 02", course: "Modern Web Application Development", dueDate: "January 21, 2026", status: "NOT SUBMITTED" },
  { id: 3, name: "JS # 19 (Class Task)", course: "Modern Web Application Development", dueDate: "December 28, 2025", status: "NOT SUBMITTED" },
];

function StatusBadge({ status }) {
  return (
    <span className="text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md border border-gray-300 text-gray-500 whitespace-nowrap">
      {status}
    </span>
  );
}

function ActionButtons() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <button className="p-1.5 rounded-md hover:bg-gray-100 transition">
        <Eye className="w-4 h-4 text-gray-500" />
      </button>
      <button className="p-1.5 rounded-md hover:bg-gray-100 transition">
        <Upload className="w-4 h-4 text-gray-500" />
      </button>
      <button className="p-1.5 rounded-md hover:bg-gray-100 transition">
        <Pencil className="w-4 h-4 text-gray-500" />
      </button>
    </div>
  );
}

export default function AssignmentTable() {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

      {/* ───── TABLE (DESKTOP) ───── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-gray-400 font-medium px-4 sm:px-6 py-4">Assignment</th>
              <th className="text-left text-gray-400 font-medium px-4 sm:px-6 py-4">Course</th>
              <th className="text-left text-gray-400 font-medium px-4 sm:px-6 py-4">Due Date</th>
              <th className="text-left text-gray-400 font-medium px-4 sm:px-6 py-4">Status</th>
              <th className="text-right text-gray-400 font-medium px-4 sm:px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition last:border-none"
              >
                <td className="px-4 sm:px-6 py-4 font-medium text-gray-800">
                  {item.name}
                </td>
                <td className="px-4 sm:px-6 py-4 text-gray-600">
                  {item.course}
                </td>
                <td className="px-4 sm:px-6 py-4 text-gray-600 whitespace-nowrap">
                  {item.dueDate}
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <div className="flex justify-end">
                    <ActionButtons />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ───── CARDS (MOBILE) ───── */}
      <div className="md:hidden divide-y divide-gray-100">
        {assignments.map((item) => (
          <div key={item.id} className="p-4 flex flex-col gap-2">

            {/* top */}
            <div className="flex justify-between items-start gap-2">
              <p className="text-sm font-semibold text-gray-800 leading-snug">
                {item.name}
              </p>
              <ActionButtons />
            </div>

            {/* course */}
            <p className="text-xs text-gray-500 leading-snug">
              {item.course}
            </p>

            {/* bottom */}
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-gray-400">{item.dueDate}</p>
              <StatusBadge status={item.status} />
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}