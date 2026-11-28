// hooks/useTaskForm.js
import { useState, useEffect } from "react";

export const useTaskForm = (onAddTask, initialTask) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});

  // Set initial values when editing
  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || "");
      setDescription(initialTask.description || "");
      setStatus(initialTask.status || "pending");
      setDueDate(initialTask.dueDate || "");
    } else {
      resetForm();
    }
  }, [initialTask]);

  const changeTitle = (event) => {
    setTitle(event.target.value);
  };

  const changeDescription = (event) => {
    setDescription(event.target.value);
  };

  const changeStatus = (event) => {
    setStatus(event.target.value);
  };

  const changeDueDate = (event) => {
    setDueDate(event.target.value);
  };

  const validateTitle = () => {
    const value = title.trim();

    if (!value) {
      setErrors((prev) => ({
        ...prev,
        title: "Title is required.",
      }));

      return false;
    }

    if (!/[a-zA-Z]/.test(value)) {
      setErrors((prev) => ({
        ...prev,
        title: "Title must contain at least one letter.",
      }));

      return false;
    }

    setErrors((prev) => ({
      ...prev,
      title: "",
    }));

    return true;
  };

  const validateDueDate = () => {
    const value = dueDate.trim();

    if (!value) {
      setErrors((prev) => ({
        ...prev,
        dueDate: "",
      }));

      return true;
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      setErrors((prev) => ({
        ...prev,
        dueDate: "Please provide a valid date.",
      }));

      return false;
    }

    setErrors((prev) => ({
      ...prev,
      dueDate: "",
    }));

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const titleValid = validateTitle();
    const dueDateValid = validateDueDate();

    if (!titleValid || !dueDateValid) {
      return false;
    }

    const task = {
      title: title.trim(),
      description: description.trim() || null,
      status,
      dueDate: dueDate || null,
    };

    try {
      await onAddTask(task);

      return true;
    } catch (error) {
      console.error("Task submission failed:", error.message);

      return false;
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("pending");
    setDueDate("");
    setErrors({});
  };

  return {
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
  };
};