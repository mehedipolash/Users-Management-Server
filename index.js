const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Users server is running");
});

const users = [
  { id: 1, name: "Alice", email: "alice@gmail.com" },
  { id: 2, name: "Bob", email: "bob@gmail.com" },
  { id: 2, name: "music", email: "music@gmail.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  console.log("users post method");
  console.log(req.body);
  const newUser = req.body;
  newUser.id = users.length + 1;

  //add data to the database
  users.push(newUser)

  res.send(newUser);
});

app.listen(port, () => {
  console.log(`Users server is running on port: ${port}`);
});
