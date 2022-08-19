const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const UserSchema = new Schema(
	{
		email: {
			type: String,
			unique: true,
			required: true,
		},
		fullName: {
			type: String,
			required: true,
		},
		username: {
			type: String,
			required: true,
			unique: true
		},
		phoneNumber: {
			type: String,
			required: true,
		},
		country: {
			type: String,
			required: true,
		},
		referralUsername: {
			type: String,
			// required : true
		},
		referralId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			// required : true
		},
		password: {
			type: String,
			required: true,
		},
		membershipId: {
			type: Number,
			default: 0
		},
		isMembershipActive: {
			type: Boolean,
			default: false,
		},
		role: {
			type: String,
			enum: ["admin", "user"],
			default: "user",

		},
		activated: {
			type: Boolean,
			default: false,
		},
		profileImage: {
			type: String,
		},
		blocked: {
			type: Boolean,
			default: false
		},
		accLimit: {
			type: String,
			enum: ['2x', '5x',null],
		},
		wallet: {
			type: String,
		},
		activeMembershipRef: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "membership",
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("User", UserSchema);
