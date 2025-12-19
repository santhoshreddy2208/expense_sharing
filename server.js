
const express = require("express");
const app = express();
app.use(express.json());

app.use("/users", require("./routes/users"));
app.use("/groups", require("./routes/groups"));
app.use("/expenses", require("./routes/expenses"));
app.use("/balances", require("./routes/balances"));
app.use("/settle", require("./routes/settle"));

app.listen(5000, () => console.log("Server running on port 5000"));
