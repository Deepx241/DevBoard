
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

// GET all projects
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM projects WHERE user_id = $1 ORDER BY id DESC",
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      projects: result.rows,
    });
  } catch (error) {
    console.error("Error fetching projects:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
});

// GET project by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM projects WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching project:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch project",
    });
  }
});

// CREATE project
router.post("/", async (req, res) => {
  try {
    const {
      name,
      description,
      status = "Active",
      progress = 0,
      category,
      deadline,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO projects
       (name, description, status, progress, category, deadline, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        name.trim(),
        description || "",
        status,
        progress,
        category || "",
        deadline || null,
        req.user.id,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating project:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
});

// UPDATE project
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      status,
      progress,
      category,
      deadline,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    const result = await pool.query(
      `UPDATE projects
       SET
         name = $1,
         description = $2,
         status = $3,
         progress = $4,
         category = $5,
         deadline = $6
       WHERE id = $7 AND user_id = $8
       RETURNING *`,
      [
        name.trim(),
        description || "",
        status,
        progress,
        category || "",
        deadline || null,
        id,
        req.user.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating project:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update project",
    });
  }
});

// DELETE project
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM projects WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleting project:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete project",
    });
  }
});

module.exports = router;
