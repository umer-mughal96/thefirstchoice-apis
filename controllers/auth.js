const generateToken = require("../utils/jwt");
const bcrypt = require("bcrypt");
const Token = require("../models/Token");
const {OAuth2Client} = require("google-auth-library");
const User = require('../models/User')
const {validationResult} = require("express-validator");
const {StatusCodes} = require("http-status-codes");
const random = require("randomstring")
const client = new OAuth2Client(
	"577210671376-f8jma6jbeh2ise31rgp23jv42hfmbpgg.apps.googleusercontent.com"
);
const dayjs = require('dayjs');
const AccountDetails = require("../models/Account");
const {getUser} = require("../services/user");
const sendEmailToUser = require("../utils/email");
const {updateUser} = require("../services/user");
const cron = require('node-cron')
const jwt = require("jsonwebtoken");
const moment = require("moment");
//POST        @REGISTER USER
//API         @  '/register '

const registerUser = async (req, res, next) => {
	try {
		const {email, password, referralUsername, username} = req.body;
		const errors = validationResult(req);


		if (!errors.isEmpty()) {
			return res
				.status(StatusCodes.BAD_REQUEST)
				.json({success: false, errors: errors.array()});
		}

		let userByEmail = await getUser({email})
		let userByUsername = await getUser({username})
		if (userByEmail) {
			return res
				.status(400)
				.json({success: false, msg: "Email already exist"});
		}
		if (userByUsername) {
			return res
				.status(400)
				.json({success: false, msg: "Username already exist"});
		}
		const salt = await bcrypt.genSalt(10);
		let newDcryptPassword = await bcrypt.hash(password, salt);
		let referralAccount = null;
		let user = null;
		if (referralUsername) {
			referralAccount = await getUser({username: referralUsername});
			if (!referralAccount) {
				return res.status(400).json({success: false, msg: "Referral does not exist!"})
			}
			if (referralAccount) {
				user = await User.create({...req.body, password: newDcryptPassword, referralId: referralAccount?._id ? referralAccount?._id : null, referralUsername: referralUsername ? referralUsername : null});
			}
		} else {
			// When Create New Admin Account
			// user = await User.create({...req.body, password: newDcryptPassword, referralId: null, referralUsername: null, role: 'admin', activated: true}); // For Admin
			// await AccountDetails.create({userId: user.id})
			return res.status(400).json({success: false, msg: 'Referral Required!'});
		}
		await AccountDetails.create({userId: user.id})
		const payload = {
			user: {
				id: user.id,
			}


		}
		const token = await generateToken(payload)
		await sendEmailToUser(user, `${process.env.USER_REACT_APP_DOMAIN}/auth/activate?token=${token}`, 'verification');
		res.status(201).json({success: true, msg: "Successfully Registered!"});


	} catch (err) {
		console.log(err);
		res.status(500).json({success: false, error: err.message});
	}
};

//POST        @LOGIN USER
//API         @  '/signin'

const userLogin = async (req, res, next) => {
	try {
		const {email, username, password} = req.body;
		let user = undefined;
		if (email) {
			user = await getUser({email})
		} else {
			user = await getUser({username})
		}
		if (!user) {
			return res
				.status(404)
				.json({success: false, msg: "Invalid Credentials!"});
		} else if (!user.activated) {
			return res
				.status(400)
				.json({success: false, msg: "Pleasee activate your account!"});
		} else if (user.blocked) {
			return res
				.status(400)
				.json({success: false, msg: "Your account suspended contact support."});
		}
		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return res
				.status(404)
				.json({success: false, msg: "Invalid Credentials"});
		}

		const payload = {
			user: {
				id: user.id,
				role: user.role,
			},
		};

		const token = await generateToken(payload);
		const loginUser = await getUser({email: user.email}).select("-password");        //  sameSite: 'None' for productionnonly
		return res.cookie('token', token, {httpOnly: true, secure: process.env.NODE_ENV == 'development' ? false : true, maxAge: 86400000 , sameSite :process.env.NODE_ENV == 'production' && 'None' }).status(200).json({success: true, activated: loginUser.activated, role : user.role , blocked: loginUser.blocked});
	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 127 ~ userLogin ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};

//POST        @FORGOT PASSWORD
//API         @  '/forgotpassword'

const forgotPassword = async (req, res, next) => {
	try {
		const {username, email} = req.body;
		let user;
		if (email) {
			user = await getUser({email})
		} else {
			user = await getUser({username})
		}
		if (!user) {
			return res.status(404).json({success: false, msg: "Invalid username or email!"});
		}

		let forgetCode = random.generate({
			length: 6,
			charset: "numeric",
		});
		const tokenExist = await Token.findOne({userId: user.id})

		let userToken = new Token({
			userId: user.id,
			token: forgetCode,
		});
		if (!tokenExist) {

			await sendEmailToUser(user, forgetCode, 'forgot');
			await userToken.save();
			setTimeout(async () => {
				await Token.findOneAndDelete({userId: user.id})
				console.log("TOKEN DELETED !!!")
			}, 100000)
			return res.status(200).json({success: true, msg: "Send link to your email"});
		}
		res.status(200).json({success: true, msg: "Already sent Try again in 10 minutes"});
	} catch (err) {
		res.status(500).json({success: false, error: err.message});
	}
};

//POST        @VERIFY TOKEN
//API         @  '/verify'

const verifyToken = async (req, res, next) => {
	try {
		const {token, password} = req.body;
		if (!token) {
			return res
				.status(404)
				.json({success: false, msg: "Provide Your Token"});
		}
		const tokenUser = await Token.findOne({token});

		if (!tokenUser) {
			return res
				.status(404)
				.json({success: false, msg: "Invalid verification code."});
		}
		const user = await getUser({_id: tokenUser.userId}).select(
			"-password"
		);

		if (!user) {
			return res.status(404).json({success: false, msg: "Invalid User!"});
		}

		if (!password) {
			return res
				.status(404)
				.json({success: false, msg: "Password required"});
		}

		const salt = await bcrypt.genSalt(10);
		let newHashedPassword = await bcrypt.hash(password, salt);
		let updateUserWithNewPassword = {password: newHashedPassword};
		await updateUser(
			user.id,
			updateUserWithNewPassword
		);
		await Token.findOneAndDelete({token})
		res.status(200).json({success: true, updateUser, msg: "Password successfully updated!"});
	} catch (err) {
		res.status(500).json({success: false, error: err.message});
	}
};



const activateAccount = async (req, res, next) => {
	try {
		const {token} = req.query;
		if (!token) {
			return res.status(400).json({success: false, msg: "Token expired !"});
		}
		const decoded = await jwt.decode(token, process.env.JWT_SECRET);
		if (!decoded) {
			return res.status(400).json({success: false, msg: "Invalid Token !"});
		}
		const {user} = decoded;
		let obj = {
			activated: true
		}
		await updateUser(user.id, obj)
		res.status(200).json({success: true, msg: "Verified"});

	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 332 ~ activateAccount ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
}



const status = async (req, res, next) => {
	try {

		res.status(200).json({success: true});
	} catch (err) {
		res.status(500).json({success: false, error: err.message});
	}
};

const getMe = async (req, res, next) => {
	try {
		const {id} = req.user;
		const user = await getUser({_id: id}).populate('activeMembershipRef', 'expiry').select('-password -role')
		if (user?.blocked || !user) {
			return res.clearCookie("token").status(400).json({success: false, msg: "Account Suspended!"});
		}
		res.status(200).json({success: true, user});
	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 354 ~ getMe ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};


const logout = async (req, res, next) => {
	try {
		res.clearCookie("token").status(200).json({success: true});
	} catch (err) {
		res.status(500).json({success: false, error: err.message});
	}
};


module.exports = {
	registerUser,
	userLogin,
	forgotPassword,
	verifyToken,
	status,
	logout,
	activateAccount,
	getMe
};
