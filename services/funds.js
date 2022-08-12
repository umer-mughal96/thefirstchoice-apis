const Fund = require("../models/Fund");

const allUserFunds = (query, pagination) => {
	return Fund.find(query, {}, pagination).populate('userId','username')
};

module.exports = {
	allUserFunds
};
