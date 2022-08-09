const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const {
  registerUser, userLogin, userGoogleLogin, userFacebookLogin, status, logout, forgotPassword, verifyToken, activateAccount,
} = require("../controllers/auth");
const { authenticated } = require("../middleware/auth");
router.post("/register" , [
	check("email")
	  .isEmail()
	  .withMessage("Must be valid email"),
	check("password")
	  .isLength({ min: 8 })
	  .withMessage("Minimum 8 character long"),
  ], registerUser);



router.post("/login", userLogin);
router.post("/forgot-password", forgotPassword);
router.post("/verify", verifyToken);
router.post("/verify-acc", activateAccount);
// router.post("/verify", verifyToken);


// router.post("/google", userGoogleLogin);
// router.post("/facebook", userFacebookLogin);


// router.get("/status", authenticated, status);
router.get("/logout", authenticated, logout);





module.exports = router;
