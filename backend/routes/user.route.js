import express from "express"
import { getAllUsers, login, logout, register, updateProfile, adminListUsers, adminGetUserBlogs, adminDeleteUser, adminBlockUser } from "../controllers/user.controller.js"
import { isAuthenticated, authorizeRoles } from "../middleware/isAuthenticated.js"
import { singleUpload } from "../middleware/multer.js"

const router = express.Router()

router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").get(logout)
router.route("/profile/update").put(isAuthenticated, singleUpload, updateProfile)
router.get('/all-users', getAllUsers);

// admin
router.get('/admin/users', isAuthenticated, authorizeRoles('admin'), adminListUsers);
router.get('/admin/users/:userId/blogs', isAuthenticated, authorizeRoles('admin'), adminGetUserBlogs);
router.delete('/admin/users/:userId', isAuthenticated, authorizeRoles('admin'), adminDeleteUser);
router.patch('/admin/users/:userId/block', isAuthenticated, authorizeRoles('admin'), adminBlockUser);

export default router;