import express from "express";

 import { createUser , deletedUser, getById, getUsers, patchUser } from "../controllers/user.controller.js";
//import { deleteUser } from "../controllers/user.Testcontrollers.js";
//import { putUser } from "../controllers/user.Testcontrollers.js";
//import { patchUser } from "../controllers/user.Testcontrollers.js";
const router = express.Router();
 router.get("/", getUsers);
 router.get("/:id", getById);
router.post("/", createUser);
router.delete("/:id", deletedUser);
// router.put("/:id", putUser);
router.patch("/:id", patchUser);


export default router;