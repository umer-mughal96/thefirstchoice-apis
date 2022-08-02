const express = require("express");
const {addMembership, getAllMemberships, deleteMemmbership} = require("../controllers/membership");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/", authenticated, isAdmin , addMembership);
router.get("/all", authenticated, isAdmin,getAllMemberships);


router.delete("/", authenticated ,  isAdmin, deleteMemmbership);






module.exports = router;
