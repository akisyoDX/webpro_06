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

function parseNumberOrText(value) {
  const raw = String(value ?? "").trim();
  if (raw === "") return "";
  const normalized = raw.replace(/[０-９．－]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
  const num = Number(normalized);
  return Number.isNaN(num) ? raw : num;
}

function normalizeDate(value) {
  const raw = String(value ?? "").trim();
  if (raw === "") return "";
  const half = raw.replace(/[０-９]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
  const m = half.match(/^(\d{4})[\s/\-.年]+(\d{1,2})[\s/\-.月]+(\d{1,2})日?$/);
  if (!m) return raw;
  return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
}

app.get("/", (req, res) => {
  res.redirect("/expense");
});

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
    date: normalizeDate(req.body.date),
    item: req.body.item,
    category: req.body.category,
    price: parseNumberOrText(req.body.price),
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
  detail.date = normalizeDate(req.body.date);
  detail.item = req.body.item;
  detail.category = req.body.category;
  detail.price = parseNumberOrText(req.body.price);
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

// ==================================================
// システムB：トレーニング記録システム（/training）
// ==================================================
let trainings = [
  { id: 1, date: "2026-12-01", exercise: "ベンチプレス", weight: 60, reps: 10, sets: 3, memo: "フォーム意識" },
  { id: 2, date: "2026-12-03", exercise: "スクワット", weight: 80, reps: 8, sets: 3, memo: "深さ十分" },
  { id: 3, date: "2026-12-06", exercise: "デッドリフト", weight: 90, reps: 6, sets: 3, memo: "腰の張り注意" },
  { id: 4, date: "2026-12-10", exercise: "ラットプルダウン", weight: 50, reps: 12, sets: 3, memo: "背中意識" },
  { id: 5, date: "2026-12-14", exercise: "ダンベルカール", weight: 12, reps: 12, sets: 3, memo: "左右均等に実施" }
];

app.get("/training", (req, res) => {
  res.render("training", { data: trainings });
});

app.get("/training/create", (req, res) => {
  res.redirect("/public/training_new.html");
});

app.post("/training", (req, res) => {
  const newdata = {
    id: getNextId(trainings),
    date: normalizeDate(req.body.date),
    exercise: req.body.exercise,
    weight: parseNumberOrText(req.body.weight),
    reps: parseNumberOrText(req.body.reps),
    sets: parseNumberOrText(req.body.sets),
    memo: req.body.memo
  };
  trainings.push(newdata);
  res.redirect("/training");
});

app.get("/training/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = trainings.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/training");
  }
  res.render("training_edit", { data: detail });
});

app.post("/training/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = trainings.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/training");
  }
  detail.date = normalizeDate(req.body.date);
  detail.exercise = req.body.exercise;
  detail.weight = parseNumberOrText(req.body.weight);
  detail.reps = parseNumberOrText(req.body.reps);
  detail.sets = parseNumberOrText(req.body.sets);
  detail.memo = req.body.memo;
  res.redirect("/training");
});

app.get("/training/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = trainings.findIndex((row) => row.id === id);
  if (index !== -1) {
    trainings.splice(index, 1);
  }
  res.redirect("/training");
});

app.get("/training/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = trainings.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/training");
  }
  res.render("training_detail", { data: detail });
});

// ==================================================
// システムC：時間割管理システム（/timetable）
// ==================================================
let timetables = [
  { id: 1, name: "Webプログラミング", day: "月", period: 2, room: "6301", teacher: "須田 宇宙", credit: 2 },
  { id: 2, name: "データ構造とアルゴリズム", day: "火", period: 1, room: "7204", teacher: "佐藤 健", credit: 2 },
  { id: 3, name: "コンピュータネットワーク", day: "水", period: 3, room: "6102", teacher: "鈴木 太郎", credit: 2 },
  { id: 4, name: "データベース基礎", day: "木", period: 2, room: "7305", teacher: "高橋 花子", credit: 2 },
  { id: 5, name: "ソフトウェア工学", day: "金", period: 4, room: "6203", teacher: "田中 一郎", credit: 2 }
];

app.get("/timetable", (req, res) => {
  res.render("timetable", { data: timetables });
});

app.get("/timetable/create", (req, res) => {
  res.redirect("/public/timetable_new.html");
});

app.post("/timetable", (req, res) => {
  const newdata = {
    id: getNextId(timetables),
    name: req.body.name,
    day: req.body.day,
    period: parseNumberOrText(req.body.period),
    room: req.body.room,
    teacher: req.body.teacher,
    credit: parseNumberOrText(req.body.credit)
  };
  timetables.push(newdata);
  res.redirect("/timetable");
});

app.get("/timetable/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = timetables.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/timetable");
  }
  res.render("timetable_edit", { data: detail });
});

app.post("/timetable/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = timetables.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/timetable");
  }
  detail.name = req.body.name;
  detail.day = req.body.day;
  detail.period = parseNumberOrText(req.body.period);
  detail.room = req.body.room;
  detail.teacher = req.body.teacher;
  detail.credit = parseNumberOrText(req.body.credit);
  res.redirect("/timetable");
});

app.get("/timetable/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = timetables.findIndex((row) => row.id === id);
  if (index !== -1) {
    timetables.splice(index, 1);
  }
  res.redirect("/timetable");
});

app.get("/timetable/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = timetables.find((row) => row.id === id);
  if (!detail) {
    return res.redirect("/timetable");
  }
  res.render("timetable_detail", { data: detail });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
