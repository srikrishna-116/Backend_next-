import express from "express";
import {
  sinup,
  loginUser,
  logout,
  checkAuth

} from "../controller/user.js";
import authUser from"../controller/authuser.js"



const router = express.Router();


// Public routes
router.post("/sinup", sinup);

router.post("/loginuser",loginUser);
// Protected routes
router.get("/logout", authUser, logout);
router.get("/checkAuth", authUser, checkAuth);



export default router;