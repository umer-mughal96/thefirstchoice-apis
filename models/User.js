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
		},
		phoneNumber: {
			type: String,
			required: true,
		},
		dateOfBirth: {
			type: String,
		},
		country: {
			type: String,
			required: true,
		},
		referralUsername: {
			type: String,
			required: true,
		},
		password: {
			type: String,
			required: true,
		},
		membership : {
			type : String,
			enum : ["free", "standard"],
			default : "free"
		},
		role: {
			type: String,
			required: true,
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
