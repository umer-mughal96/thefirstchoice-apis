const express = require("express");
const {addFunds, getUserFunds} = require("../controllers/fund");
const {updateuserDetails} = require("../controllers/user");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/add", authenticated, addFunds);
router.get("/", authenticated, getUserFunds);







module.exports = router;
