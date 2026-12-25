"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

function getNextId(list) {
  if (list.length === 0) return 1;
  let maxId = 0;
  for (const row of list) {
    if (row.id > maxId) {
      maxId = row.id;
    }
  }
  return maxId + 1;
}

// ==================================================
// システムA：家計簿システム（/expense）
// ==================================================
let expenses = [
  { id: 1, date: "2026-12-01", item: "学食ランチ", category: "食費", price: 550, payment: "現金", memo: "A定食" },
  { id: 2, date: "2026-12-02", item: "電車定期チャージ", category: "交通費", price: 3000, payment: "ICカード", memo: "通学用" },
  { id: 3, date: "2026-12-05", item: "コンビニコーヒー", category: "食費", price: 150, payment: "電子マネー", memo: "朝" },
  { id: 4, date: "2026-12-10", item: "参考書", category: "書籍", price: 2400, payment: "クレジットカード", memo: "Web技術関連" },
  { id: 5, date: "2026-12-15", item: "スーパー買い物", category: "食費", price: 1280, payment: "現金", memo: "夕食の食材" }
];

app.get("/expense", (req, res) => {
  res.render("expense", { data: expenses });
});

app.get("/expense/create", (req, res) => {
  res.redirect("/public/expense_new.html");
});

app.post("/expense", (req, res) => {
  const newdata = {
    id: getNextId(expenses),
    date: req.body.date,
    item: req.body.item,
    category: req.body.category,
    price: Number(req.body.price),
    payment: req.body.payment,
    memo: req.body.memo
  };
  expenses.push(newdata);
  res.redirect("/expense");
});

app.get("/expense/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = expenses.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/expense");
  }
  res.render("expense_edit", { data: detail });
});

app.post("/expense/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = expenses.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/expense");
  }
  detail.date = req.body.date;
  detail.item = req.body.item;
  detail.category = req.body.category;
  detail.price = Number(req.body.price);
  detail.payment = req.body.payment;
  detail.memo = req.body.memo;
  res.redirect("/expense");
});

app.get("/expense/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = expenses.findIndex((row) => row.id === id);
  if (index !== -1) {
    expenses.splice(index, 1);
  }
  res.redirect("/expense");
});

app.get("/expense/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = expenses.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/expense");
  }
  res.render("expense_detail", { data: detail });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
