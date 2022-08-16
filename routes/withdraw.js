const express = require("express");
const {addFunds, getUserFunds} = require("../controllers/fund");
const {createSupportTicket, getAllTickets, replyTicket} = require("../controllers/support");
const {updateuserDetails} = require("../controllers/user");
const {createWithdraw, getAllWithdraws} = require("../controllers/withdraw");
const router = express.Router();
const {authenticated} = require("../middleware/auth");
const {isAdmin} = require('../middleware/roles')





router.post("/create", authenticated, createWithdraw);
router.get("/", authenticated, getAllWithdraws);








module.exports = router;
