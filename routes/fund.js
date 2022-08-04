const express = require("express");
const {addFunds, getUserFunds, getAllUsersFunds} = require("../controllers/fund");
const {updateuserDetails} = require("../controllers/user");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/add", authenticated, addFunds);
router.get("/", authenticated, getUserFunds);


router.get("/all-funds", authenticated ,  isAdmin, getAllUsersFunds);

router.get("/approve-fund", authenticated ,  isAdmin, getAllUsersFunds);




module.exports = router;
