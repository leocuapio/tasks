const express = require("express");
const { getTasks, postTask, delTask, patchTask, putTask } = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);

router.post("/", postTask);

router.delete("/", delTask);

router.patch("/", patchTask);

router.put("/", putTask)

module.exports = router;