const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Membership = require("../models/Membership");
const {memberships} = require("../data/membership");
const Account = require("../models/Account");

const addMembership = async (req, res, next) => {
	try {

		await Membership.create(req.body);
		res.status(201).json({success: true, msg: "Membership added!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getAllMemberships = async (req, res, next) => {
	try {
		const mermberships = await Membership.find();
		res.status(200).json({success: true, mermberships});
	} catch (err) {
		console.log("🚀 ~ file: membership.js ~ line 23 ~ getAllMemberships ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};


const deleteMemmbership = async (req, res, next) => {
	try {
		const {membership_id} = req.body;
		await Membership.findOneAndDelete({membership_id});
		res.status(200).json({success: true, msg: "Membership deleted!"});
	} catch (err) {
		console.log("🚀 ~ file: membership.js ~ line 35 ~ deleteMemmbership ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};

const userBuyMembership = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {membershipId, packageAmount, unlockLevels} = req.body;
		const currenntPackgaeDetails = memberships.find((mem) => mem.membershipId == membershipId && mem.unlockLevels == unlockLevels && mem.packageAmount == packageAmount);
		function addDays(date, days) {
			var result = new Date(date);
			result.setDate(result.getDate() + days);
			return result;
		}
		const exipry = addDays(Date.now(), 208);
		if (!currenntPackgaeDetails) {
			return res.status(400).json({success: true, msg: "Package details are incorrect"})
		}
		currenntPackgaeDetails.userId = id;
		currenntPackgaeDetails.isActive = true;
		currenntPackgaeDetails.isPaid = true;
		currenntPackgaeDetails.expiry = exipry;





		const userMemberships = await Membership.find({userId: id});
		let isAnyMembershipUserHave = false;
		userMemberships.find(membership => {
			if (membership.isActive) {
				isAnyMembershipUserHave = true;
				return membership
			}

		});
		if (userMemberships.length > 0 && isAnyMembershipUserHave) {
			return res.status(400).json({success: false, msg: "You already have one membership active!"});
		} else {
			const accountDetails = await Account.findOne({userId: id});
			// console.log("🚀 ~ file: membership.js ~ line 78 ~ userBuyMembership ~ accountDetails", accountDetails)
			const existingUser = await getUser({_id: id});

			if (accountDetails.totalDeposit > currenntPackgaeDetails.packageAmount || accountDetails.totalDeposit == currenntPackgaeDetails.packageAmount) {

				//Write Algo here if user have enouugh balance and right package and nothing pack active.
				existingUser.membershipId = membershipId;
				await existingUser.save()
				const accountDetailss = await Account.findOne({userId: id});
				accountDetailss.totalDeposit -= packageAmount;
				await accountDetailss.save();
				await Membership.create(currenntPackgaeDetails);

				console.log('this user come from referral and will send comissions to there referrals ====== >')
				const referralChainUsers = {
					directReferral: null,
					level1: 10,
					level2: 5,
					level3: 4,
					level4: 3,
					level5: 2,
					level6: 1,
					level7: 1,
					level8: 1,
					level9: 1
				}

				const user = await getUser({_id: id});
				console.log("🚀 ~ file: membership.js ~ line 101 ~ userBuyMembership ~ user", user)
				if (user.referralId) {

					const getMyDirectReferralUser = await getUser({_id: user.referralId});
					if (getMyDirectReferralUser.membershipId) {

						referralChainUsers.directReferral = getMyDirectReferralUser._id;
					}
					if (!getMyDirectReferralUser.referralId) {
						return res.status(200).json({success: true, msg: "Comission recorded!", referralChainUsers});

					} else {
						const getLevel1ReferralUser = await getUser({_id: getMyDirectReferralUser.referralId})
						if (getLevel1ReferralUser.membershipId) {
							referralChainUsers.level1 = getMyDirectReferralUser._id;
							
						} 
						if (!getLevel1ReferralUser.referralId) {
							return res.status(200).json({success: true, msg: "Comission recorded!", referralChainUsers});
						}

						// if(getLevel1ReferralUser.membershipId && memberships.find((mem) => mem.membershipId == getLevel1ReferralUser.membershipId).unlockLevels > 1){

						// }


					}


				} else {

					return res.status(201).json({success: true, msg: "Membership Created!"});
				}






			} else {
				return res.status(400).json({success: false, msg: "In-Suffiecient funds!"});
			}
		}



		// res.status(200).json({success: true, mermberships});
	} catch (err) {
		console.log("🚀 ~ file: membership.js ~ line 45 ~ userBuyMembership ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};
module.exports = {
	getAllMemberships,
	addMembership,
	deleteMemmbership,
	userBuyMembership
};
