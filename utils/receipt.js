const Account = require("../models/Account");
const History = require("../models/History");
const Membership = require("../models/Membership");
const {getCompanyAccount, getUser} = require("../services/user");

const generateReceipt = async ({from, to, receiptType, amount, userId, level}) => {
	try {
		const receipt = {
			from,
			to,
			receiptType,
			userId,
			amount,
			level
		}
		const toAccount = await Account.findOne({userId: to});
		const user = await getUser({_id: to});
		const membership = await Membership.findOne({userId: to,  isActive: true, expired: false})
		if (user?.role == 'user' && membership) {
			let isReach2x5x = +toAccount?.myEarning + +toAccount?.referralEarning
			let totalLimit = user?.accLimit == '2x' ? 2 : user?.accLimit == '5x' ? 5 : null;
			if (membership?.dailyIncome + isReach2x5x >= membership?.packageAmount * totalLimit) {
				let amountToSent= (membership?.packageAmount * totalLimit) - isReach2x5x;
				toAccount.referralEarning += amountToSent
				toAccount.totalBalance += amountToSent;
				let remainingAmount = amountToSent
				membership.isActive = false;
				membership.expired = true;
				membership.roiStart = false;
				await membership.save();
				user.membershipId = 0;
				user.isMembershipActive = false;
				user.activeMembershipRef = null;
				user.accLimit = null;
				await user.save();
				await toAccount.save()
				receipt.amount = remainingAmount;
				await History.create(receipt);
			} else {
				toAccount.referralEarning += amount;
				toAccount.totalBalance += amount;
				user.accLimit = null;
				user.save();
				await toAccount.save()
				await History.create(receipt);
			}
		} else if (user?.role == 'admin') {
			toAccount.referralEarning += amount;
			toAccount.totalBalance += amount;
			await toAccount.save()
			await History.create(receipt);
		}
	} catch (error) {
		console.log("🚀 ~ file: receipt.js ~ line 5 ~ generateReceipt ~ error", error)

	}
}




module.exports = {generateReceipt}