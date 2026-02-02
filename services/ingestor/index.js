const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.json({ service: "ingestor", status: "ok" });
});

app.listen(port, () => {
  console.log(`Ingestor listening on ${port}`);
});
