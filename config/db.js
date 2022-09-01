const {UserRefreshClient} = require('google-auth-library');
const {Mongoose} = require('mongoose');

const mongoose = require('mongoose');
const Anouncement = require('../models/Anouncement');
const Membership = require('../models/Membership');
const User = require('../models/User');
const {updateUser} = require('../services/user');

const connectDB = async () => {
	try {
		const con = await mongoose.connect(process.env.MONGO_URI, {
			useNewUrlParser: true,
			useCreateIndex: true,
			useUnifiedTopology: true,
			useFindAndModify: false,
		});
		console.log(`MongoDB connected ${con.connection.host}`.cyan.underline.bold);
		// const users = ['AOUN '];
		// for (let i = 0; i < users.length; i++) {
		// 	const user = await User.findOne({username: users[i]});
		// 	if (user?._id) {
		// 		function addDays(date, days) {
		// 			var result = new Date(date);
		// 			result.setHours(23, 59, 0, 0);
		// 			result.setDate(result.getDate() + days);
		// 			return result;
		// 		}
		// 		const package = {
		// 			membershipId: 4,
		// 			packageAmount: 1000,
		// 			unlockLevels: 9,
		// 			userId: user?._id,
		// 			isActive: true,
		// 			dailyIncome: 5.50,
		// 			expiry: addDays(new Date(), 365),
		// 			roiStart: true,
		// 			network: true,
		// 			isPaid: true,
		// 		}

		// 		const mem = await Membership.create(package)
		// 		const a = await updateUser(user._id, {membershipId: 4, activeMembershipRef: mem?._id, accLimit: '5x', isMembershipActive: true})
		// 		console.log("=======================> Updated Success")
		// 	}else{
		// 		console.log("=======================> User Not Found" ,users[i] )
		// 	}
		// }
		const anouncment = await Anouncement.find();
		if(anouncment.length < 1){
			await Anouncement.create({message: 'Something', alert: 'info'})
		}


	} catch (err) {
		console.log(`Error ${err.message}`.red);
		process.exit(1);
	}
};

module.exports = connectDB;
