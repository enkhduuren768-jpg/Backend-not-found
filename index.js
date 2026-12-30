import { error } from "console";
import { randomUUID } from "crypto";
import express from "express";
import { writeFileSync, readFileSync, read } from "fs";

const app = express();
const port = 8000;

const path = "./inventory.json";

app.use(express.json());

app.get("/api/items", (req, res) => {
  const data = JSON.parse(readFileSync(path));
  res.status(200).json(data);
});

app.get("/api/items/:id", (req, res) => {
  const itemId = req.params.id;
  const items = JSON.parse(readFileSync(path));
  const foundItem = items.find((item) => item.id === itemId);
  res.status(200).json({ data: foundItem });
  if (!foundItem) {
    res.status(404).json({ error: "Item not found" });
    return;
  }
});

app.post("/api/items", (req, res) => {
  const { name, quantity } = req.body;

  const items = JSON.parse(readFileSync(path));

  if (!name.trim() || quantity < 0) {
  }
  res.status(400).json({ error: "Provide a name non-negative integer quantity." });
  return;

  const newItem = {
    id: randomUUID(),
    name,
    quantity,
  };

  items.push(newItem);
  writeFileSync(path, JSON.stringify(items));

  res.status(201).json(items);
});
app.delete("/api/items/:id", (req, res) => {
  const itemId = req.params.id;
  const items = JSON.parse(readFileSync(path));
  const remainingItems = items.filter((item) => item.id !== itemId);
  if (remainingItems.includes(itemId)) {
    res.status(404).json({ error: "Item not found" });
    return;
  }
  writeFileSync(path, JSON.stringify(remainingItems));
  res.status(204).end();
});

app.patch("/api/items/:id", (req, res) => {
  const itemId = req.params.id;


  const items = JSON.parse(readFileSync(path));
  const foundItem = items.find((item) => item.id === itemId);
  if (!foundItem) {
    res.status(404).json({ error: "Item not found" });
    return;
  }
  const { quantity=  foundItem.quantity , name=  foundItem.quantity } = req.body;
  foundItem.quantity = quantity;
  foundItem.quantity = name();
  writeFileSync(path, JSON.stringify(items));
  res.status(200).json({ message: "Updated" });
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
