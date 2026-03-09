import express from "express";
import { getUsers } from "../controllers/user.Testcontrollers.js";
import { addUser } from "../controllers/user.Testcontrollers.js";
import { deleteUser } from "../controllers/user.Testcontrollers.js";
import { putUser } from "../controllers/user.Testcontrollers.js";
import { patchUser } from "../controllers/user.Testcontrollers.js";
const router = express.Router();
router.get("/", getUsers);
router.post("/", addUser);
router.delete("/:id", deleteUser);
router.put("/:id", putUser);
router.patch("/:id", patchUser);


export default router;