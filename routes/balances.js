
const router = require("express").Router();
const db = require("../db");

router.get("/:userId", async (req, res) => {
  const id = req.params.userId;
  const [owe] = await db.query("SELECT * FROM user_balances WHERE from_user_id=?", [id]);
  const [owed] = await db.query("SELECT * FROM user_balances WHERE to_user_id=?", [id]);
  res.json({ owe, owed });
});

module.exports = router;
