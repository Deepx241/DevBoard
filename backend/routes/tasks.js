
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        t.*,
        p.name AS project_name
      FROM tasks t
      LEFT JOIN projects p ON t.project_id = p.id AND p.user_id = $1
      WHERE t.user_id = $1
      ORDER BY t.created_at DESC
    `, [req.user.id]);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      tasks: result.rows,
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
});

// GET task statistics
router.get("/stats", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total_tasks,
        COUNT(*) FILTER (
          WHERE status = 'Pending'
        ) AS pending_tasks,
        COUNT(*) FILTER (
          WHERE status = 'In Progress'
        ) AS in_progress_tasks,
        COUNT(*) FILTER (
          WHERE status = 'Completed'
        ) AS completed_tasks
      FROM tasks
      WHERE user_id = $1
    `, [req.user.id]);

    const stats = result.rows[0];

    res.status(200).json({
      success: true,
      stats: {
        totalTasks: Number(stats.total_tasks),
        pendingTasks: Number(stats.pending_tasks),
        inProgressTasks: Number(stats.in_progress_tasks),
        completedTasks: Number(stats.completed_tasks),
      },
    });
  } catch (error) {
    console.error("Error fetching task statistics:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch task statistics",
    });
  }
});

// GET task by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching task:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch task",
    });
  }
});

// CREATE task
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      status = "Pending",
      priority = "Medium",
      dueDate,
      projectId,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO tasks
       (title, description, status, priority, due_date, project_id, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        title.trim(),
        description || null,
        status,
        priority,
        dueDate || null,
        projectId || null,
        req.user.id,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating task:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
});

// UPDATE task
router.put("/:id", async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      projectId,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const result = await pool.query(
      `UPDATE tasks
       SET
         title = $1,
         description = $2,
         status = $3,
         priority = $4,
         due_date = $5,
         project_id = $6,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $7 AND user_id = $8
       RETURNING *`,
      [
        title.trim(),
        description || null,
        status,
        priority,
        dueDate || null,
        projectId || null,
        req.params.id,
        req.user.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating task:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
});

// DELETE task
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *",
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleting task:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
});

module.exports = router;
