
const router = require("express").Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { group_id, paid_by_user_id, total_amount, split_type, splits } = req.body;

  const [e] = await db.query(
    "INSERT INTO expenses (group_id, paid_by_user_id, total_amount, split_type) VALUES (?,?,?,?)",
    [group_id, paid_by_user_id, total_amount, split_type]
  );

  let calculatedSplits = {};

  if (split_type === "EQUAL") {
    const perUser = total_amount / splits.length;
    splits.forEach(u => calculatedSplits[u] = perUser);
  }

  if (split_type === "EXACT") {
    const sum = Object.values(splits).reduce((a,b)=>a+b,0);
    if (sum !== total_amount) return res.status(400).json({ error: "Exact split mismatch" });
    calculatedSplits = splits;
  }

  if (split_type === "PERCENT") {
    let total = 0;
    for (let u in splits) {
      calculatedSplits[u] = total_amount * (splits[u] / 100);
      total += splits[u];
    }
    if (total !== 100) return res.status(400).json({ error: "Percent not 100" });
  }

  for (let user in calculatedSplits) {
    await db.query("INSERT INTO expense_splits VALUES (?,?,?)", [e.insertId, user, calculatedSplits[user]]);

    if (user != paid_by_user_id) {
      await db.query(
        "INSERT INTO user_balances VALUES (?,?,?) ON DUPLICATE KEY UPDATE balance_amount = balance_amount + ?",
        [user, paid_by_user_id, calculatedSplits[user], calculatedSplits[user]]
      );
    }
  }

  res.json({ message: "Expense added & balances updated" });
});

module.exports = router;
