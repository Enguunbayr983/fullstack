"use client";

import { useEffect, useState } from "react";

const API = "http://localhost:4000";

export const ExpenseWeb = () => {
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [editingId, setEditingId] = useState(null);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API}/expenses`);
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (event) => {
    event.preventDefault();
    if (!title || !amount) return;

    const newExpense = {
      title,
      amount: Number(amount),
      category,
    };

    try {
      const response = await fetch(
        editingId ? `${API}/expenses/${editingId}` : `${API}/expenses`,
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newExpense),
        },
      );

      const updatedExpenses = await response.json();
      setExpenses(updatedExpenses);

      setTitle("");
      setAmount("");
      setCategory("food");
      setEditingId(null);
    } catch (error) {
      console.error("Failed to save expense:", error);
    }
  };

  const handleEditExpense = (expense) => {
    setEditingId(expense.id);
    setTitle(expense.title);
    setAmount(String(expense.amount));
    setCategory(expense.category);
  };

  const handleDeleteExpense = async (id) => {
    try {
      const response = await fetch(`${API}/expenses/${id}`, {
        method: "DELETE",
      });

      const remainedExpenses = await response.json();
      setExpenses(remainedExpenses);

      if (editingId === id) {
        setEditingId(null);
        setTitle("");
        setAmount("");
        setCategory("food");
      }
    } catch (error) {
      console.error("Failed to delete expense:", error);
    }
  };

  const totalSpent = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );

  const categoryLabels = {
    food: "🍔 food",
    transport: "🚌 transport",
    fun: "🎬 fun",
    school: "📚 school",
  };

  return (
    <main className="min-h-screen bg-slate-900 px-6 py-10 text-white">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold">💸 Your waste</h1>
          <p className="mt-2 text-lg font-semibold text-slate-400">
            You have wasted
            <span className="text-2xl font-bold text-rose-400">
              {totalSpent}₮
            </span>
          </p>
        </div>

        <form
          onSubmit={handleAddExpense}
          className="mx-auto mb-10 flex max-w-3xl flex-col gap-4 rounded-xl bg-slate-800 p-6 shadow-md sm:flex-row"
        >
          <input
            type="text"
            placeholder="What did u buy"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 outline-none "
            required
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-white outline-none "
          >
            <option value="food">🍔 food</option>
            <option value="transport">🚌 transport</option>
            <option value="fun">🎬 fun</option>
            <option value="school">📚 school</option>
          </select>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white "
          >
            {editingId ? "Update" : "Add"}
          </button>
        </form>

        {expenses.length === 0 ? (
          <p className="text-center text-slate-400">No expenses.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="group flex flex-col justify-between rounded-xl bg-slate-800 p-5 shadow-md transition-all "
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-blue-400">
                      {categoryLabels[expense.category] || expense.category}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEditExpense(expense)}
                        className="text-sm text-blue-400 hover:text-blue-300"
                        title="Edit"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="text-sm text-slate-400 hover:text-rose-400"
                        title="Delete"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-lg font-bold text-white">
                    {expense.title}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xl font-semibold text-slate-300">
                    {Number(expense.amount)}₮
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
