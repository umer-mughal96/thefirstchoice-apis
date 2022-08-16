const express = require("express");
const {updateuserDetails, getAllUsers,uploadProfileImage,getUserAccountDetails, getMyReferrals} = require("../controllers/user");
const router = express.Router();
const {authenticated} = require("../middleware/auth");
const {isAdmin} = require("../middleware/roles");
const {uploadImage} = require("../middleware/upload");

router.patch("/account-details", authenticated, updateuserDetails);

router.get("/all", authenticated, isAdmin, getAllUsers);
router.post("/profile-image", authenticated , uploadImage.single('profile'), uploadProfileImage);
router.get("/account", authenticated , getUserAccountDetails);
router.get("/referrals", authenticated , getMyReferrals);


// router.post("/google", userGoogleLogin);
// router.post("/facebook", userFacebookLogin);


// router.get("/status", authenticated, status);






module.exports = router;
