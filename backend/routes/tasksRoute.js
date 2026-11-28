// routes/tasksRoute.js
const express = require("express");
const router = express.Router();

const validateTaskFilter = require("../middleware/validateTaskFilter.js");
const validateTaskSort = require("../middleware/validateTaskSort.js");
const validateTask = require("../middleware/validateTask.js");

const {
  getAllTasksController,
  getTaskByIdController,
  createTaskController,
  updateTaskController,
  deleteTaskController,
} = require("../controllers/tasksController.js");

// GET all tasks
router.get("/", validateTaskFilter, validateTaskSort, getAllTasksController);

// GET single task
router.get("/:id", getTaskByIdController);

// CREATE task
router.post("/", validateTask("create"), createTaskController);

// UPDATE complete task
router.put("/:id", validateTask("put"), updateTaskController);

// UPDATE partial task
router.patch("/:id", validateTask("update"), updateTaskController);

// DELETE task
router.delete("/:id", deleteTaskController);

module.exports = router;