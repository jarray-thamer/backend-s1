import { users } from "../data/userData.js";

export const getAllUsers = (req, res) => {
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
};

export const createUser = (req, res) => {
  try {
    const newUser = req.body;
    if (!newUser.name) {
      return res.status(400).json({ success: false, message: "missing name!" });
    }
    const newId = users.length + 1;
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
};
