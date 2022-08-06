const express = require("express");
const {getMyAccountDetails} = require("../controllers/account");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.get("/me", authenticated, getMyAccountDetails);





module.exports = router;
