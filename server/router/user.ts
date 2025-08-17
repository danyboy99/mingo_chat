import express from "express";
import { createUserView, createUserContro } from "../controller/user";

const router = express.Router();
//get routes for registring user
router.get("/register", createUserView);

//post routes for registring user
router.post("/register", createUserContro);

export default router;
