import User from "../models/userModel.js";
import { errorRes, sucessRes } from "../utils/responseHandler.js";

const signup = async (req, res) => {
  try {
    const body = req.body;

    if (!body.email || !body.password || !body.username) {
      return errorRes(400, false, "Email, password and username are required", res);
    }

    const user = new User(body);
    await user.save();

    return sucessRes(200, true, "signup successfully", res);
  } catch (error) {
    return errorRes(400, false, error.message, res);
  }
};

const login = (req, res) => {};

export { signup, login };