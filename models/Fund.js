const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const shortid = require('shortid');

const FundSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		token: {
			type: String,
			enum: ['trc20'],
			required: true,
			default: 'trc20'
		},
		amount: {
			type: Number,
			required: true
		},
		reason : {
			type :String,

		},
		transactionId: {
			type: String,
			required: true
		},
		network: {
			type: String,
			default: "Tron"
		},
		status: {
			type: String,
			enum: ['pending', 'approved', 'cancelled'],
			default: 'pending'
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



module.exports = mongoose.model("fund", FundSchema);
