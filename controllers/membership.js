const {getUser, getCompanyAccount} = require("../services/user");
const Membership = require("../models/Membership");
const {memberships} = require("../data/membership");
const Account = require("../models/Account");
const {generateReceipt} = require("../utils/receipt");
const History = require("../models/History");
const {use} = require("../routes/account");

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
			result.setHours(23, 59, 0, 0);
			result.setDate(result.getDate() + days);
			return result;
		}
		if (!currenntPackgaeDetails) {
			return res.status(400).json({success: true, msg: "Package details are incorrect"})
		}
		currenntPackgaeDetails.expiry = addDays(new Date(), 365);

		const userMemberships = await Membership.find({userId: id});
		// console.log(userMemberships);
		// return;
		let isAnyMembershipUserHave = false;
		userMemberships.find(membership => {
			if (membership.isActive && membership.isPaid) {
				isAnyMembershipUserHave = true;
				return membership
			}

		});
		if (userMemberships.length > 0 && isAnyMembershipUserHave) {
			return res.status(400).json({success: false, msg: "You already have one membership active!"});
		}

		const accountDetails = await Account.findOne({userId: id});
		const existingUser = await getUser({_id: id});

		if (accountDetails.totalDeposit > currenntPackgaeDetails.packageAmount || accountDetails.totalDeposit == currenntPackgaeDetails.packageAmount) {
			const referralChainUsers = {
				directReferral: null,
				level1: null,
				level2: null,
				level3: null,
				level4: null,
				level5: null,
				level6: null,
				level7: null,
				level8: null,
				level9: null
			}

			const percentageAmount = {
				direct: '10',
				1: '5',
				2: '4',
				3: '3',
				4: '2',
				5: '1',
				6: '1',
				7: '1',
				8: '1',
				9: '1',
			}

			const user = await getUser({_id: id});
			if (user?.referralId) {
				// Direct Level 
				const getMyDirectReferralUser = await getUser({_id: user.referralId});
				if (getMyDirectReferralUser.membershipId >= 1) {
					referralChainUsers.directReferral = getMyDirectReferralUser._id;
					const receipt = {
						from: user._id,
						to: getMyDirectReferralUser._id,
						receiptType: 'direct',
						userId: getMyDirectReferralUser._id,
						amount: (percentageAmount['direct'] / 100) * packageAmount
					}
					const recept = await generateReceipt(receipt);
				}
				if (!getMyDirectReferralUser.referralId) {


				} else {
					// Level 1 Start
					const getLevel1ReferralUser = await getUser({_id: getMyDirectReferralUser.referralId})
					if (getLevel1ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel1ReferralUser.membershipId).unlockLevels >= 1) {
						referralChainUsers.level1 = getLevel1ReferralUser._id;
						const receipt = {
							from: user._id,
							to: getLevel1ReferralUser._id,
							receiptType: 'indirect',
							userId: getLevel1ReferralUser._id,
							amount: (percentageAmount['1'] / 100) * packageAmount,
							level: 1
						}

						const recept = await generateReceipt(receipt);

					}
					if (!getLevel1ReferralUser.referralId) {

					} else {
						// Level 2 Start
						const getLevel2ReferralUser = await getUser({_id: getLevel1ReferralUser.referralId})
						if (getLevel2ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel2ReferralUser.membershipId).unlockLevels >= 2) {
							referralChainUsers.level2 = getLevel2ReferralUser._id;
							const receipt = {
								from: user._id,
								to: getLevel2ReferralUser._id,
								receiptType: 'indirect',
								userId: getLevel2ReferralUser._id,
								amount: (percentageAmount['2'] / 100) * packageAmount,
								level: 2
							}

							const recept = await generateReceipt(receipt);
						}
						if (!getLevel2ReferralUser.referralId) {

						} else {
							// Level 3 Start
							const getLevel3ReferralUser = await getUser({_id: getLevel2ReferralUser.referralId})
							if (getLevel3ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel3ReferralUser.membershipId).unlockLevels >= 3) {
								referralChainUsers.level3 = getLevel3ReferralUser._id;
								const receipt = {
									from: user._id,
									to: getLevel3ReferralUser._id,
									receiptType: 'indirect',
									userId: getLevel3ReferralUser._id,
									amount: (percentageAmount['3'] / 100) * packageAmount,
									level: 3
								}

								const recept = await generateReceipt(receipt);
							}
							if (!getLevel3ReferralUser.referralId) {

							} else {
								// Level 4 Start
								const getLevel4ReferralUser = await getUser({_id: getLevel3ReferralUser.referralId})
								if (getLevel4ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel4ReferralUser.membershipId).unlockLevels >= 4) {
									referralChainUsers.level4 = getLevel4ReferralUser._id;
									const receipt = {
										from: user._id,
										to: getLevel4ReferralUser._id,
										receiptType: 'indirect',
										userId: getLevel4ReferralUser._id,
										amount: (percentageAmount['4'] / 100) * packageAmount,
										level: 4
									}

									const recept = await generateReceipt(receipt);
								}
								if (!getLevel4ReferralUser.referralId) {

								} else {
									// Level 5 Start
									const getLevel5ReferralUser = await getUser({_id: getLevel4ReferralUser.referralId})
									if (getLevel5ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel5ReferralUser.membershipId).unlockLevels >= 5) {
										referralChainUsers.level5 = getLevel5ReferralUser._id;
										const receipt = {
											from: user._id,
											to: getLevel5ReferralUser._id,
											receiptType: 'indirect',
											userId: getLevel5ReferralUser._id,
											amount: (percentageAmount['5'] / 100) * packageAmount,
											level: 5
										}

										const recept = await generateReceipt(receipt);
									}
									if (!getLevel5ReferralUser.referralId) {

									} else {
										// Level 6 Start
										const getLevel6ReferralUser = await getUser({_id: getLevel5ReferralUser.referralId})
										if (getLevel6ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel6ReferralUser.membershipId).unlockLevels >= 6) {
											referralChainUsers.level6 = getLevel6ReferralUser._id;
											const receipt = {
												from: user._id,
												to: getLevel6ReferralUser._id,
												receiptType: 'indirect',
												userId: getLevel6ReferralUser._id,
												amount: (percentageAmount['6'] / 100) * packageAmount,
												level: 6
											}

											const recept = await generateReceipt(receipt);
										}
										if (!getLevel6ReferralUser.referralId) {

										} else {
											// Level 7 Start
											const getLevel7ReferralUser = await getUser({_id: getLevel6ReferralUser.referralId})
											if (getLevel7ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel7ReferralUser.membershipId).unlockLevels >= 7) {
												referralChainUsers.level7 = getLevel7ReferralUser._id;
												const receipt = {
													from: user._id,
													to: getLevel7ReferralUser._id,
													receiptType: 'indirect',
													userId: getLevel7ReferralUser._id,
													amount: (percentageAmount['7'] / 100) * packageAmount,
													level: 7
												}

												const recept = await generateReceipt(receipt);
											}
											if (!getLevel7ReferralUser.referralId) {

											} else {
												// Level 8 Start
												const getLevel8ReferralUser = await getUser({_id: getLevel7ReferralUser.referralId})
												if (getLevel8ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel8ReferralUser.membershipId).unlockLevels >= 8) {
													referralChainUsers.level8 = getLevel8ReferralUser._id;
													const receipt = {
														from: user._id,
														to: getLevel8ReferralUser._id,
														receiptType: 'indirect',
														userId: getLevel8ReferralUser._id,
														amount: (percentageAmount['8'] / 100) * packageAmount,
														level: 8
													}

													const recept = await generateReceipt(receipt);
												}
												if (!getLevel8ReferralUser.referralId) {

												} else {
													// Level 9 Start
													const getLevel9ReferralUser = await getUser({_id: getLevel8ReferralUser.referralId})
													if (getLevel9ReferralUser.membershipId >= 1 && memberships.find((mem) => mem.membershipId == getLevel9ReferralUser.membershipId).unlockLevels >= 9) {
														referralChainUsers.level9 = getLevel9ReferralUser._id;
														const receipt = {
															from: user._id,
															to: getLevel9ReferralUser._id,
															receiptType: 'indirect',
															userId: getLevel9ReferralUser._id,
															amount: (percentageAmount['9'] / 100) * packageAmount,
															level: 9
														}

														const recept = await generateReceipt(receipt);
													}
												}
											}
										}
									}
								}
							}
						}
					}

				}
				if (isAnyMembershipUserHave) {
					const currentMembership = await Membership.findOne({userId: id, isActive: true, isPaid: true});
					currentMembership.isActive = false;
					currentMembership.expired = true;
					currentMembership.roiStart = false;
					await currentMembership.save();
				}
				currenntPackgaeDetails.userId = id;
				currenntPackgaeDetails.isPaid = true;
				currenntPackgaeDetails.isActive = true;
				existingUser.membershipId = membershipId;
				const myReferralUser = await getUser({username: existingUser.referralUsername})
				myReferralUser.accLimit = '5x';
				await myReferralUser.save();
				existingUser.isMembershipActive = true;
				accountDetails.totalDeposit -= packageAmount;
				accountDetails.referralEarning = 0;
				accountDetails.myEarning = 0;
				await accountDetails.save();
				const mem = await Membership.create(currenntPackgaeDetails);
				existingUser.activeMembershipRef = mem._id;
				if (userMemberships.length > 0) {
					existingUser.accLimit = '5x';
				} else {
					existingUser.accLimit = '2x';
				}



				await existingUser.save();
				const receipt = {
					from: process.env.COMPANY_ACC_ID,
					to: user._id,
					receiptType: 'package',
					userId: user._id,
					amount: packageAmount
				}
				await History.create(receipt);
				return res.status(201).json({success: true, msg: "Successfully purchased!", referralChainUsers});

			} else {
				// When admin create new package
				if (user?._id == process.env.COMPANY_ACC_ID && user?.role == 'admin') {
					currenntPackgaeDetails.userId = id;
					currenntPackgaeDetails.isPaid = true;
					currenntPackgaeDetails.isActive = true;
					const mem = await Membership.create(currenntPackgaeDetails);
					existingUser.membershipId = membershipId;
					existingUser.isMembershipActive = true;
					existingUser.activeMembershipRef = mem._id;
					existingUser.accLimit = '5x';
					await existingUser.save();
					const accountDetails = await Account.findOne({userId: id});
					accountDetails.totalDeposit -= packageAmount;
					accountDetails.referralEarning = 0;
					accountDetails.myEarning = 0;
					await accountDetails.save();
					const receipt = {
						from: process.env.COMPANY_ACC_ID,
						to: user._id,
						receiptType: 'package',
						userId: user._id,
						amount: packageAmount
					}
					await History.create(receipt);
					return res.status(201).json({success: true, msg: 'Admin Membership Purchased!'});
				} else {
					return res.status(400).json({success: false, msg: 'Invalid Permmissions!'});
				}

			}

		} else {
			return res.status(400).json({success: false, msg: "In-Suffiecient funds!"});
		}

	} catch (err) {
		console.log("🚀 ~ file: membership.js ~ line 339 ~ userBuyMembership ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};
module.exports = {
	getAllMemberships,
	addMembership,
	deleteMemmbership,
	userBuyMembership
};
