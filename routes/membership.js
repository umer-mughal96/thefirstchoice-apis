const express = require("express");
const {userBuyMembership, getAllMemberships, deleteMemmbership} = require("../controllers/membership");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





// router.post("/", authenticated , addMembership);
router.get("/all", authenticated, isAdmin,getAllMemberships);
router.post("/buy", authenticated,userBuyMembership);


// router.delete("/", authenticated ,  isAdmin, deleteMemmbership);






module.exports = router;
