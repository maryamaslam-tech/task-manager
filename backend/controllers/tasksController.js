// controller/tasksController.js
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../models/tasksModel.js");

const sendValidationError = require("../utils/sendValidationError.js");

const getAllTasksController = async (req, res, next) => {
  try {
    const { status, dueDate, sort, order } = req.query;

    const tasks = await getAllTasks(status, dueDate, sort, order);

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskByIdController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return sendValidationError(res, "Task ID must be a positive integer");
    }

    const task = await getTaskById(Number(id));

    if (!task) {
      return sendValidationError(res, "Task not found", 404);
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const createTaskController = async (req, res, next) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const newTask = await createTask({
      title,
      description: description ?? null,
      status,
      dueDate: dueDate ?? null,
    });

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

const updateTaskController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return sendValidationError(res, "Task ID must be a positive integer");
    }

    const updatedTask = await updateTask(Number(id), req.body);

    if (!updatedTask) {
      return sendValidationError(res, "Task not found", 404);
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

const deleteTaskController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return sendValidationError(res, "Task ID must be a positive integer");
    }

    const deletedTask = await deleteTask(Number(id));

    if (!deletedTask) {
      return sendValidationError(res, "Task not found", 404);
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task: deletedTask,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTasksController,
  getTaskByIdController,
  createTaskController,
  updateTaskController,
  deleteTaskController,
};