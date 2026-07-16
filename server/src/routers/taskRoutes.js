const express = require("express");
const { getTasks, postTask, delTask, patchTask, putTask } = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);

router.post("/", postTask);

router.delete("/:id", delTask);

router.patch("/:id", patchTask);

router.put("/:id", putTask)

module.exports = router;