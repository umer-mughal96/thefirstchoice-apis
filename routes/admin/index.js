const express = require("express");
const {authenticated} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/roles");
const router = express.Router();
const {blockUser, unBlockUser,getUsersByUsername, userEmailActivationBypass, updateStatusOfFund,getAllUsersFunds, addFundsToUserAccountManually, replyTicket, getUserAllDetail, approveWithdraw, getAllWithdrawl, getAllSupportTickets, getWithdrawById, getTicketById, getAllRepliesOfTicket, updateNetworker, getFundById}= require('../../controllers/admin');





router.post("/block-user", authenticated, isAdmin, blockUser);
router.post("/unblock-user", authenticated, isAdmin, unBlockUser);
router.post("/email-bypass", authenticated, isAdmin, userEmailActivationBypass);
router.post("/find-user", authenticated, isAdmin, getUsersByUsername);

router.get("/all-funds", authenticated ,  isAdmin, getAllUsersFunds);
router.get("/all-withdraws", authenticated ,  isAdmin, getAllWithdrawl);
router.get("/all-tickets", authenticated ,  isAdmin, getAllSupportTickets);
router.get("/withdraw", authenticated ,  isAdmin, getWithdrawById);
router.get("/ticket", authenticated ,  isAdmin, getTicketById);
router.get("/fund", authenticated ,  isAdmin, getFundById);
router.get("/", authenticated ,  isAdmin, getAllUsersFunds);

router.post("/approve-fund", authenticated ,  isAdmin, updateStatusOfFund);
router.patch("/update-networker", authenticated ,  isAdmin, updateNetworker);
router.post("/add/fund-manually", authenticated ,  isAdmin, addFundsToUserAccountManually);
router.post("/ticket/reply", authenticated , replyTicket);
router.get("/replies", authenticated , getAllRepliesOfTicket);
router.get("/user/detail", authenticated ,  isAdmin, getUserAllDetail);
router.patch("/withdraw-status", authenticated ,  isAdmin, approveWithdraw);


module.exports = router;
