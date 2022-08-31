const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AnouncemmentSchemma = new Schema(
	{
		message: {
			type: String,
			required: true
		},
		alert : {
			type : String,
			enum : ['warning','info']
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("anouncement", AnouncemmentSchemma);
