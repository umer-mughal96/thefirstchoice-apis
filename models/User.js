const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const UserSchema = new Schema(
	{
		email: {
			type: String,
			unique: true,
			required: true,
		},
		full_name: {
			type: String,
			required: true,
		},
		username: {
			type: String,
			required: true,
		},
		phone_number: {
			type: String,
			required: true,
		},
		date_of_birth: {
			type: String,
		},
		country: {
			type: String,
			required: true,
		},
		referral_username: {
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
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("User", UserSchema);
