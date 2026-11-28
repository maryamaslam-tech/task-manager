// services/taskApi.js
const API_URL = "http://localhost:5000/tasks";

// Helper function
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
  }

  return data;
};

// Get all tasks
export const getTasks = async (filters = {}) => {
  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });

  const url = query.toString() ? `${API_URL}?${query.toString()}` : API_URL;

  const response = await fetch(url);

  return handleResponse(response);
};

// Get task by ID
export const getTaskById = async (taskId) => {
  const response = await fetch(`${API_URL}/${taskId}`);

  return handleResponse(response);
};

// Create task
export const createTask = async (task) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return handleResponse(response);
};

// Update task
export const updateTask = async (taskId, task) => {
  const response = await fetch(`${API_URL}/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return handleResponse(response);
};

// Delete task
export const deleteTask = async (taskId) => {
  const response = await fetch(`${API_URL}/${taskId}`, {
    method: "DELETE",
  });

  return handleResponse(response);
};

// Complete or change task status
export const patchTask = async (taskId, task) => {
  const response = await fetch(`${API_URL}/${taskId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return handleResponse(response);
};
