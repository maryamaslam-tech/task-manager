// components/TaskItem.jsx
import { Calendar, PencilIcon, TrashIcon } from "lucide-react";

const TaskItem = ({
  id,
  title,
  description,
  status,
  dueDate,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  const isCompleted = status === "Completed";

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  const borderColor = {
    Pending: "border-yellow-300",
    "In Progress": "border-indigo-400",
    Completed: "border-green-200",
  };

  const textColor = {
    Pending: "text-slate-800",
    "In Progress": "text-slate-800",
    Completed: "text-slate-500 line-through",
  };

  return (
    <div
      onDoubleClick={() => {
        if (!isCompleted) {
          onToggleComplete(id, "completed");
        }
      }}
      title="Double-click to mark as completed"
      className={`rounded-lg border-2 bg-white
      px-3 py-3 transition
      ${borderColor[status]}`}
    >
      <div className="flex justify-between items-start gap-2 mb-2">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          {/* Complete Checkbox */}
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(event) => {
              onToggleComplete(
                id,
                event.target.checked ? "completed" : "pending",
              );
            }}
            onDoubleClick={(event) => event.stopPropagation()}
            aria-label={`Mark ${title} as completed`}
            className="mt-1 h-4 w-4 shrink-0
            cursor-pointer accent-green-600"
          />

          <h2
            className={`min-w-0 flex-1 wrap-break-word
            font-bold sm:text-xl ${textColor[status]}`}
          >
            {title}
          </h2>
        </div>

        <p
          className={`shrink-0 text-xs sm:text-sm
          px-2 py-1 rounded-2xl ${statusColor[status]}`}
        >
          {status}
        </p>
      </div>

      <p className={`mb-2 text-sm wrap-break-word ${textColor[status]}`}>
        {description || "No description provided."}
      </p>

      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <Calendar className="h-4 w-4 text-slate-500" />

          <p className="text-xs sm:text-sm text-slate-500">
            Due: {dueDate || "No due date"}
          </p>
        </div>

        <div className="flex gap-2 items-center">
          <button
            type="button"
            aria-label="Edit Task"
            onClick={() => onEdit(id)}
          >
            <PencilIcon
              className="h-6 w-6 text-indigo-700
              bg-indigo-50 p-1 rounded
              hover:bg-indigo-100 active:bg-indigo-200"
            />
          </button>

          <button
            type="button"
            aria-label="Delete Task"
            onClick={() => onDelete(id)}
          >
            <TrashIcon
              className="h-6 w-6 text-red-700
              bg-red-50 p-1 rounded
              hover:bg-red-100 active:bg-red-200"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;