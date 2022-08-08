const express = require("express");
const {addFunds, getUserFunds, getAllUsersFunds,updateStatusOfFund} = require("../controllers/fund");
const {updateuserDetails} = require("../controllers/user");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/receipt", authenticated);





module.exports = router;
