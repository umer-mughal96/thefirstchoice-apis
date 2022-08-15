const Fund = require("../models/Fund");

const allUserFunds = (query, pagination) => {
	return Fund.find(query, {}, pagination)
};

module.exports = {
	allUserFunds
};
