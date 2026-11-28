// pages/Task.jsx
import { useState } from "react";

import { Navbar } from "../components/Navbar.jsx";
import { Plus } from "lucide-react";

import Form from "../components/TaskForm.jsx";
import List from "../components/TaskList.jsx";
import DeleteConfirmation from "../components/DeleteConfirmation.jsx";

import useTasks from "../hooks/useTasks.js";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const {
    tasks,
    loading,
    error,
    addTask,
    editTask,
    removeTask,
    changeTaskStatus,
  } = useTasks();

  // Create or update task
  const handleSaveTask = async (task) => {
    if (editingTask) {
      await editTask(editingTask.task_id, task);
      setEditingTask(null);
    } else {
      await addTask(task);
    }
  };

  // Open edit form
  const handleEditTask = (id) => {
    const selectedTask = tasks.find((task) => task.task_id === id);

    if (selectedTask) {
      setEditingTask(selectedTask);
      setShowForm(true);
    }
  };

  // Open delete confirmation
  const handleDeleteTask = (id) => {
    const selectedTask = tasks.find((task) => task.task_id === id);

    if (selectedTask) {
      setDeletingTask(selectedTask);
    }
  };

  // Confirm deletion
  const confirmDelete = async () => {
    if (!deletingTask) return;

    try {
      await removeTask(deletingTask.task_id);
      setDeletingTask(null);
    } catch (error) {
      alert(error.message);
    }
  };

  // Complete or uncomplete task
  const handleToggleComplete = async (id, status) => {
    try {
      await changeTaskStatus(id, status);
    } catch (error) {
      alert(error.message);
    }
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <main className="h-screen flex flex-col overflow-hidden bg-slate-50">
      <Navbar />

      {/* Header */}
      <section className="shrink-0 px-4">
        <div className="max-w-7xl mx-auto w-full">
          <h1
            className="text-2xl sm:text-4xl font-bold
          mt-3 sm:mt-5 text-slate-900"
          >
            Task Manager
          </h1>

          <p className="mt-1 sm:mt-2 sm:text-xl text-slate-500">
            Organize your tasks and stay productive.
          </p>

          <hr className="mt-3 text-gray-600 mb-5" />
        </div>
      </section>

      {/* Mobile Add Button */}
      <button
        type="button"
        onClick={() => {
          setEditingTask(null);
          setShowForm(true);
        }}
        aria-label="Add Task"
        className="fixed bottom-6 right-6 z-40
        rounded-full bg-indigo-600 p-4 text-white
        shadow-lg hover:bg-indigo-700 active:bg-indigo-800
        lg:hidden"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Main Content */}
      <section className="flex-1 min-h-0 px-4 pb-4">
        <div
          className="h-full max-w-7xl mx-auto
        grid grid-cols-1 lg:grid-cols-5 gap-4"
        >
          {/* Desktop Form */}
          <div
            className="hidden lg:block lg:col-span-2
          min-h-0 lg:max-h-full lg:overflow-y-auto"
          >
            <Form onAddTask={handleSaveTask} initialTask={editingTask} />
          </div>

          {/* Mobile Form */}
          {showForm && (
            <div
              className="fixed inset-0 z-50
            bg-slate-900/40 flex items-center
            justify-center p-4 lg:hidden"
            >
              <Form
                onAddTask={handleSaveTask}
                initialTask={editingTask}
                onClose={handleCloseForm}
              />
            </div>
          )}

          {/* Task List */}
          <div className="lg:col-span-3 min-h-0 overflow-y-auto">
            {loading ? (
              <p className="text-center py-10 text-indigo-600">
                Loading tasks...
              </p>
            ) : error && tasks.length === 0 ? (
              <div
                className="rounded-xl bg-red-50
              border border-red-200 p-5 text-red-700"
              >
                {error}
              </div>
            ) : (
              <>
                {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

                <List
                  tasks={tasks}
                  onAddTask={() => {
                    setEditingTask(null);
                    setShowForm(true);
                  }}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Delete Confirmation Modal */}
      {deletingTask && (
        <DeleteConfirmation
          taskTitle={deletingTask.title}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingTask(null)}
        />
      )}
    </main>
  );
}

export default App;