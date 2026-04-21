import express from "express";

const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Ahmed" },
  { id: 2, name: "Mohamed" },
  { id: 3, name: "Marwa" },
];

app.get("/users", (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Users retrvied Successfuly !",
      users,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, msg: "Something wrong happened !", error });
  }
});

app.post("/users", (req, res) => {
  try {
    const newUser = req.body;
    if (!newUser.name) {
      return res.status(400).json({ success: false, message: "missing name!" });
    }
    const newId = user.length + 1;
    users.push({ id: newId, name: newUser.name });
    res.status(201).json({
      message: "User Created Successfuly !",
      success: true,
      newUserData: { id: newId, name: newUser.name },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something wrong, try again later !" + error.message,
    });
  }
});

app.listen(3000, () => console.log("Server Running on PORT: 3000"));
