const express = require("express");
const {addFunds, getUserFunds, getAllUsersFunds,updateStatusOfFund} = require("../controllers/fund");
const {getUserAllHistorties} = require("../controllers/history");
const {updateuserDetails} = require("../controllers/user");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.get("/", authenticated , getUserAllHistorties);





module.exports = router;
