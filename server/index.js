 require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connecté ✅"))
  .catch(err => console.log(err));

const userSchema = new mongoose.Schema({ nom: String, prenom: String, age: Number });
const User = mongoose.model("User", userSchema);

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post("/add", async (req, res) => {
  const { nom, prenom, age } = req.body;
  const newUser = new User({ nom, prenom, age });
  await newUser.save();
  res.json(newUser);
});

app.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Supprimé" });
});

app.listen(3001, "0.0.0.0", () => console.log("Serveur lancé sur 3001"));