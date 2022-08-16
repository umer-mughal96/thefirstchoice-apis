const express = require("express");
const {addFunds, getUserFunds} = require("../controllers/fund");
const {createSupportTicket, getAllTickets, replyTicket} = require("../controllers/support");
const {updateuserDetails} = require("../controllers/user");
const router = express.Router();
const { authenticated } = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/appeal", authenticated, createSupportTicket);
router.get("/tickets", authenticated, getAllTickets);
router.post("/ticket/reply", authenticated, replyTicket);







module.exports = router;
