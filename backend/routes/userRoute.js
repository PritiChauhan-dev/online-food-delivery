const express = require("express");

const {
    registerUser,
    loginUser,
    listUsers,
    deleteUser,
} = require("../controllers/userController");

const upload = require("../middleware/upload");

const router = express.Router();


// =====================================================
// REGISTER USER
// POST: /api/user/register
// =====================================================

router.post(
    "/register",
    upload.single("image"),
    registerUser
);


// =====================================================
// LOGIN USER
// POST: /api/user/login
// =====================================================

router.post(
    "/login",
    loginUser
);


// =====================================================
// LIST ALL USERS
// GET: /api/user/list
// =====================================================

router.get(
    "/list",
    listUsers
);


// =====================================================
// DELETE USER
// POST: /api/user/delete
// =====================================================

router.post(
    "/delete",
    deleteUser
);


module.exports = router;