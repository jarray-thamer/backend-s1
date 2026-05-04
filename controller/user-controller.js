import User from "../models/User.js";

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name) {
      res.status(400).json({ success: false, message: "name is required !" });
    }
    const newUser = await User.create({ name, email });
    res
      .status(201)
      .json({ success: true, message: "User created !✅", user: newUser });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Something Wrong in creating user !" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email },
      { returnDocument: "after" },
    );

    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, massage: "User not found !" });
    }

    res
      .status(200)
      .json({ success: true, massage: "User Updated ✅", user: updatedUser });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Something Wrong in updating user!" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res
        .status(404)
        .json({ success: false, massage: "User not found !" });
    }

    res.status(200).json({ success: true, massage: "User Deleted ✅" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Something Wrong in deleting user!" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const allUsers = await User.find();
    res.status(200).json({ success: true, allUsers });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something Wrong in getting All users!",
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, massage: "User not found !" });
    }
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something Wrong in getting All users!",
    });
  }
};
