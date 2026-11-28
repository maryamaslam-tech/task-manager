// components/EmptyTask.jsx
import { ClipboardList } from "lucide-react";
const EmptyTask = ({ onAddTask }) => {
  return (
    <section
      className="flex flex-col items-center justify-center
      gap-3 mt-2 sm:mt-5 bg-indigo-50 border border-indigo-200 p-6 rounded-lg"
    >
      <ClipboardList className="h-12 w-12 text-indigo-600" />
      <p className="text-black text-2xl font-bold">No tasks yet!</p>
      <p className="text-black text-sm text-center">
        You haven't added any tasks yet. Start by creating your first task.
      </p>
      <button
      type="button"
        onClick={onAddTask}
        className="inline-flex items-center text-sm font-medium text-indigo-700 hover:underline active:text-indigo-500"
      >
        Ready to get started?
      </button>
    </section>
  );
};
export default EmptyTask;

