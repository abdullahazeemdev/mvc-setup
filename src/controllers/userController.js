import User from "../models/userModel.js";
import { errorRes, sucessRes } from "../utils/responseHandler.js";

const getAllUsers = async (req, res) => {
  try {
    const allUser = await User.find();
    if(allUser){
    return sucessRes(200, true, "fetched all users" , res, allUser);
  }
  } catch (error) {
    return errorRes(404, false, error.message, res);
  }
};

export { getAllUsers };