// components/TaskList.jsx
import { useState } from "react";

import { SearchIcon } from "lucide-react";

import TaskSummary from "./TaskSummary.jsx";
import EmptyTask from "./EmptyTask.jsx";
import TaskItem from "./TaskItem.jsx";

const List = ({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
}) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newFirst");

  const statusLabels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
  };

  // Search and filter
  let filteredTasks = tasks.filter((task) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(searchValue) ||
      (task.description || "").toLowerCase().includes(searchValue);

    const matchesFilter = filter === "all" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Sorting
  filteredTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "newFirst") {
      return new Date(b.created_at) - new Date(a.created_at);
    }

    if (sort === "oldestFirst") {
      return new Date(a.created_at) - new Date(b.created_at);
    }

    if (sort === "dueDate") {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return a.dueDate.localeCompare(b.dueDate);
    }

    return 0;
  });

  return (
    <section
      className="mx-auto rounded-2xl border border-slate-200
      bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="mb-5 mt-0 text-xl font-bold text-slate-800">
          All Tasks
        </h2>

        <TaskSummary tasks={tasks} />

        {/* Search */}
        <div className="relative mt-3">
          <SearchIcon
            className="absolute left-3 top-1/2
            h-5 w-5 -translate-y-1/2 text-indigo-700"
          />

          <input
            type="text"
            name="search"
            id="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Task..."
            className="w-full rounded-lg border border-slate-300
            bg-white py-2 pl-10 pr-3 text-slate-900 shadow-sm
            focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Filter and Sort */}
        <div className="grid grid-cols-2 gap-3 sm:mt-3">
          <label
            htmlFor="filter"
            className="flex flex-col items-start
            mt-2 text-sm font-medium text-slate-700"
          >
            Filter
            <select
              name="filter"
              id="filter"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="mt-1 w-full rounded-lg
              border border-slate-300 bg-white
              px-3 py-2.5 text-slate-900 shadow-sm
              focus:border-indigo-500 focus:outline-none
              focus:ring-2 focus:ring-indigo-100"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <label
            htmlFor="sort"
            className="flex flex-col items-start
            mt-2 text-sm font-medium text-slate-700"
          >
            Sort
            <select
              name="sort"
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-1 w-full rounded-lg
              border border-slate-300 bg-white
              px-3 py-2.5 text-slate-900 shadow-sm
              focus:border-indigo-500 focus:outline-none
              focus:ring-2 focus:ring-indigo-100"
            >
              <option value="newFirst">New First</option>
              <option value="oldestFirst">Oldest First</option>
              <option value="dueDate">Due Date</option>
            </select>
          </label>
        </div>

        {/* Task List */}
        <div className="mt-4 gap-3 sm:gap-4 flex flex-col">
          <h2 className="text-xl font-bold text-slate-800">Your Tasks</h2>

          {tasks.length === 0 ? (
            <EmptyTask onAddTask={onAddTask} />
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p className="font-semibold">No matching tasks found.</p>

              <p className="text-sm mt-1">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.task_id}
                  id={task.task_id}
                  title={task.title}
                  description={task.description}
                  status={statusLabels[task.status]}
                  dueDate={task.dueDate}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                  onToggleComplete={onToggleComplete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default List;
