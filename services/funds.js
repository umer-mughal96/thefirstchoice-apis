const Fund = require("../models/Fund");

const allUserFunds = (query, pagination) => {
	return Fund.find(query, {}, pagination).sort({$natural:-1})
};

module.exports = {
	allUserFunds
};
