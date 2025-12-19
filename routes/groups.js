
const router = require("express").Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { group_name, members } = req.body;
  const [g] = await db.query("INSERT INTO user_groups (group_name) VALUES (?)", [group_name]);
  for (let user_id of members) {
    await db.query("INSERT INTO group_members VALUES (?,?)", [g.insertId, user_id]);
  }
  res.json({ message: "Group created" });
});

module.exports = router;
