// components//TaskForm.jsx
import { X } from "lucide-react";
import { useTaskForm } from "../hooks/useTaskForm";

const Form = ({ onAddTask, onClose, initialTask }) => {
  const {
    title,
    description,
    status,
    dueDate,
    errors,
    changeTitle,
    changeDescription,
    changeStatus,
    changeDueDate,
    handleSubmit,
    resetForm,
  } = useTaskForm(onAddTask, initialTask);

  const handleFormSubmit = async (event) => {
    const success = await handleSubmit(event);

    if (success) {
      resetForm();
      onClose?.();
    }
  };

  return (
    <section
      className="relative mx-auto w-full max-w-2xl
      rounded-2xl border border-slate-200
      bg-white p-6 shadow-sm sm:p-8"
    >
      <form onSubmit={handleFormSubmit}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="absolute right-4 top-4 rounded-full p-2
          text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-5 mt-0 pr-10 text-xl font-bold text-slate-800">
          {initialTask ? "Edit Task" : "Add Task"}
        </h2>

        {/* Title */}
        <label
          htmlFor="title"
          className="flex flex-col items-start mt-2
          text-sm font-medium text-slate-700"
        >
          Task Title
          <input
            type="text"
            name="title"
            id="title"
            value={title}
            onChange={changeTitle}
            placeholder="Enter Task Title..."
            className="mt-1 w-full rounded-lg
            border border-slate-300 bg-white
            px-3 py-2.5 text-slate-900 shadow-sm
            focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-100"
          />
          {errors.title && (
            <p className="text-xs text-red-500">{errors.title}</p>
          )}
        </label>

        {/* Description */}
        <label
          htmlFor="description"
          className="flex flex-col items-start mt-2
          text-sm font-medium text-slate-700"
        >
          Description
          <textarea
            name="description"
            id="description"
            value={description}
            onChange={changeDescription}
            placeholder="Enter description..."
            className="mt-1 w-full min-h-28 resize-y
            rounded-lg border border-slate-300 bg-white
            px-3 py-2.5 text-slate-900 shadow-sm
            focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <div className="flex flex-row flex-wrap gap-3 items-center">
          {/* Status */}
          <label
            htmlFor="status"
            className="flex flex-col flex-1
            items-start mt-2 text-sm font-medium
            text-slate-700"
          >
            Status
            <select
              name="status"
              id="status"
              value={status}
              onChange={changeStatus}
              className="mt-1 w-full rounded-lg
              border border-slate-300 bg-white
              px-3 py-2.5 text-slate-900 shadow-sm
              focus:border-indigo-500 focus:outline-none
              focus:ring-2 focus:ring-indigo-100"
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          {/* Due Date */}
          <label
            htmlFor="dueDate"
            className="flex flex-col flex-1
            items-start mt-2 text-sm font-medium
            text-slate-700"
          >
            Due Date
            <input
              type="date"
              name="dueDate"
              id="dueDate"
              value={dueDate}
              onChange={changeDueDate}
              className="mt-1 w-full rounded-lg
              border border-slate-300 bg-white
              px-3 py-2.5 text-slate-900 shadow-sm
              focus:border-indigo-500 focus:outline-none
              focus:ring-2 focus:ring-indigo-100"
            />
            {errors.dueDate && (
              <p className="text-xs text-red-500">{errors.dueDate}</p>
            )}
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 w-full rounded-lg
          bg-indigo-600 px-4 py-3 font-semibold
          text-white shadow-sm transition
          hover:bg-indigo-700 focus:outline-none
          focus:ring-2 focus:ring-indigo-500
          focus:ring-offset-2 active:bg-indigo-800"
        >
          {initialTask ? "Update Task" : "+ Add Task"}
        </button>
      </form>
    </section>
  );
};

export default Form;