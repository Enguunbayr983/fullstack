import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const getExpenses = () => {
  const rawDataFromJson = fs.readFileSync("expense.json", "utf-8");
  return JSON.parse(rawDataFromJson);
};

app.get("/expenses", (req, res) => {
  const expenses = getExpenses();
  res.json(expenses);
});

app.post("/expenses", (req, res) => {
  const newExpense = req.body;
  const expenses = getExpenses();

  const newId = expenses.length > 0 ? expenses[expenses.length - 1].id + 1 : 1;
  expenses.push({ ...newExpense, id: newId });

  fs.writeFileSync("expense.json", JSON.stringify(expenses, null, 2));
  return res.json(expenses);
});

app.delete("/expenses/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  const expenses = getExpenses();

  const remainedExpenses = expenses.filter(
    (expense) => expense.id !== deleteId,
  );
  fs.writeFileSync("expense.json", JSON.stringify(remainedExpenses, null, 2));
  res.json(remainedExpenses);
});

app.put("/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  const { amount } = req.body;

  if (!amount) {
    return res.status(400).json({ message: "Boldgue" });
  }

  const expenses = getExpenses();
  const expense = expenses.find((expense) => expense.id === id);

  if (!expense) {
    return res.status(404).json({ message: "Olddgue" });
  }

  expense.amount = Number(amount);
  fs.writeFileSync("expense.json", JSON.stringify(expenses, null, 2));

  res.json(expenses);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server: http://localhost:${PORT}`);
});
