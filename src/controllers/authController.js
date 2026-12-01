import { errorRes, sucessRes } from "../utils/responseHandler.js";

const signup = (req, res) => {
    // console.log("Signup API Hit!");
  try {
    const body = req.body;
    console.log(body)
    sucessRes(200, true, "signup successfully", [], res);
  } catch (error) {
    errorRes(400, false, error.message, res);
  }
};

const login = (req, res) => {};

export { signup, login };
