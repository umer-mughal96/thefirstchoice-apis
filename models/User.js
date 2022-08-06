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
			unique : true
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
		},
		referralId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
		password: {
			type: String,
			required: true,
		},
		membershipId : {
			type : Number
		},
		role: {
			type: String,
			enum: ["admin", "user"],
			default: "user",

		},
		activated : {
			type : Boolean,
			default  : false,
		},
		profileImage : {
			type : String,
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("User", UserSchema);
