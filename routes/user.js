const express = require("express");
const {updateuserDetails, getAllUsers,uploadProfileImage,getUserAccountDetails, getMyReferrals, getMessage, updateMessage} = require("../controllers/user");
const router = express.Router();
const {authenticated} = require("../middleware/auth");
const {isAdmin} = require("../middleware/roles");
const {uploadImage} = require("../middleware/upload");

router.patch("/account-details", authenticated, updateuserDetails);

router.get("/all", authenticated, isAdmin, getAllUsers);
router.get("/message", authenticated, getMessage);
router.patch("/message", authenticated,isAdmin, updateMessage);
router.post("/profile-image", authenticated , uploadProfileImage);
router.get("/account", authenticated , getUserAccountDetails);
router.get("/referrals", authenticated , getMyReferrals);


// router.post("/google", userGoogleLogin);
// router.post("/facebook", userFacebookLogin);


// router.get("/status", authenticated, status);






module.exports = router;
