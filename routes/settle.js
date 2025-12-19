
const router = require("express").Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { from_user_id, to_user_id, amount } = req.body;

  await db.query(
    "UPDATE user_balances SET balance_amount = balance_amount - ? WHERE from_user_id=? AND to_user_id=?",
    [amount, from_user_id, to_user_id]
  );

  await db.query(
    "DELETE FROM user_balances WHERE balance_amount <= 0"
  );

  res.json({ message: "Settlement done" });
});

module.exports = router;
