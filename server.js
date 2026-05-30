import express from "express";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const replicaApp = process.env.APP_NAME;

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the index.html file
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
  console.log(`Request served by ${replicaApp}`);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
