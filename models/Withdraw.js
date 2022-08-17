const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const shortid = require('shortid');

const WithdrawSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		amount: {
			type: Number,
			required: true
		},
		status: {
			type: String,
			enum: ['pending', 'approved', 'cancelled'],
			default: 'pending'
		},
		txId: {
			type: String,
			default: null
		},
		reason: {
			type: String,
			default: null
		},
		serialNumber: {
			type: String,
			required: true,
			default: () => shortid.generate()
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("withdraw", WithdrawSchema);
