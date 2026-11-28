// hooks/useTasks.js
import { useState, useEffect } from "react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  patchTask,
} from "../services/taskApi.js";

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks
  const fetchTasks = async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks(filters);

      setTasks(data);

      return data;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Add task
  const addTask = async (task) => {
    try {
      const data = await createTask(task);

      setTasks((prevTasks) => [...prevTasks, data]);

      return data;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Edit task
  const editTask = async (id, task) => {
    try {
      const data = await updateTask(id, task);

      setTasks((prevTasks) =>
        prevTasks.map((value) =>
          value.task_id === data.task_id ? data : value,
        ),
      );

      return data;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Delete task
  const removeTask = async (id) => {
    try {
      await deleteTask(id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.task_id !== Number(id)),
      );
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Change task status
  const changeTaskStatus = async (id, status) => {
    try {
      const data = await patchTask(id, { status });

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.task_id === data.task_id ? data : task)),
      );

      return data;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Initial fetch
  useEffect(() => {
    let ignore = false;

    const loadTasks = async () => {
      try {
        setLoading(true);

        const data = await getTasks();

        if (!ignore) {
          setTasks(data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    editTask,
    removeTask,
    changeTaskStatus,
  };
};

export default useTasks;
