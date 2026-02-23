const express = require("express");
const fs = require("fs");
const shortid = require("shortid");

const app = express();
app.use(express.json());
app.use(express.static(".")); 

const file = "data.json";

app.post("/shorten", (req, res) => {
  const { url } = req.body;

  const data = JSON.parse(fs.readFileSync(file));
  const id = shortid.generate();

  data[id] = url;
  fs.writeFileSync(file, JSON.stringify(data));

  res.json({ short: `http://localhost:3000/${id}` });
});

app.get("/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(file));
  const url = data[req.params.id];

  if (url) res.redirect(url);
  else res.send("Not found");
});

app.listen(3000, () => console.log("Server running on 3000"));