import { errorRes, sucessRes } from "../utils/responseHandler.js";

const signup = (req, res) => {
    console.log("Signup API Hit!");
  try {
    sucessRes(200, true, "signup successfully", null, res);
  } catch (error) {
    errorRes(400, false, error.message, res);
  }
};

const login = (req, res) => {};

export { signup, login };
