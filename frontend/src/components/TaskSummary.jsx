// components/TaskSummary.jsx
const TaskSummary = ({ tasks }) => {
  const total = tasks.length;

  const pending = tasks.filter((task) => task.status === "pending").length;

  const inProgress = tasks.filter(
    (task) => task.status === "in_progress",
  ).length;

  const completed = tasks.filter((task) => task.status === "completed").length;

  const summaries = [
    {
      label: "Total",
      count: total,
      style: "bg-indigo-100 border-indigo-300",
    },
    {
      label: "Pending",
      count: pending,
      style: "bg-yellow-50 border-yellow-200",
    },
    {
      label: "In Progress",
      count: inProgress,
      style: "bg-blue-50 border-blue-200",
    },
    {
      label: "Completed",
      count: completed,
      style: "bg-green-50 border-green-200",
    },
  ];

  return (
    <section
      className="mx-auto grid lg:grid-cols-4
      grid-cols-2 gap-3 mt-3"
    >
      {summaries.map((item) => (
        <div
          key={item.label}
          className={`shadow-sm p-3 rounded-lg
          text-xs sm:text-sm border ${item.style}`}
        >
          <p className="text-slate-600">{item.label}</p>

          <p className="text-xl font-bold text-slate-900 mt-1">{item.count}</p>
        </div>
      ))}
    </section>
  );
};

export default TaskSummary;