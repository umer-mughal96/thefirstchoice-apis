const {allUserHistories} = require("../services/history");


const getUserAllHistorties = async (req, res, next) => {
	try {
		const {id} = req.user;
		// const allFunds = await Fund.find({userId: id});
		const {limit, skip} = req.query;

		var query = {};
		const limitSkip = {
			limit: +limit, skip: +skip
		}
		query = {
			userId: id
		}
		const allHistories = await allUserHistories(query, limitSkip).populate('userId' , 'username')
		const allHisLength = await allUserHistories(query);
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allHisLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, pagination, histories: allHistories});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};





module.exports = {
	getUserAllHistorties,
};
