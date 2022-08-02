const express = require("express");
const {updateuserDetails, getAllUsers} = require("../controllers/user");
const router = express.Router();
const {authenticated} = require("../middleware/auth");
const {isAdmin} = require("../middleware/roles");

router.patch("/account-details", authenticated, updateuserDetails);

router.get("/all", authenticated, isAdmin, getAllUsers);


// router.post("/google", userGoogleLogin);
// router.post("/facebook", userFacebookLogin);


// router.get("/status", authenticated, status);






module.exports = router;
