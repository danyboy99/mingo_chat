import message from "../model/message";
import { CreateUserService } from "../service/user";
import { Request, Response } from "express";

export const createUserContro = async (req: Request, res: Response) => {
  try {
    const {
      firstname,
      lastname,
      email,
      username,
      gender,
      password,
      date_of_birth,
    } = req.body;
    const newUser = await CreateUserService(
      firstname,
      lastname,
      email,
      username,
      password,
      gender,
      date_of_birth
    );
    return res.json({
      message: "user created successfuly",
      data: newUser,
    });
  } catch (err: any) {
    return res.json(err);
  }
};
export const createUserView = (req: Request, res: Response) => {
  try {
    return res.render("pages/Register");
  } catch (err: any) {
    console.log("error", err.message);
    return res.redirect("/error-page");
  }
};
