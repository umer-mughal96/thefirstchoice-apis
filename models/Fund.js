const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const FundSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		token : {

			type : String,
			required : true
		},
		amount : {

			type : Number,
			required : true
		},
		
		transaction_id : {

			type : String,
			required : true
		},
		network : {
			type : String,
			default : "Tron"
		},
		status : {
			type : String,
			enum : ['pending' , 'approved' , 'cancelled'],
			default : 'pending'
		},
		activated : {
			type : Boolean,
			default : false
		}  
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("fund", FundSchema);
