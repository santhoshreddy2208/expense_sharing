
const router = require("express").Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { user_name } = req.body;
  await db.query("INSERT INTO users (user_name) VALUES (?)", [user_name]);
  res.json({ message: "User created" });
});

module.exports = router;
