const cron = require('node-cron');
const {getAllUsers} = require('../services/user');

const checkMembershipStatus = () => {

	let task = cron.schedule('27 1 * * *', async() => {
		try {
			const users = await getAllUsers();
			// iterate over users or active memberships , membership would be good.
			users.forEach((user) => {
				if(user?.activated){
					//then check membership plans who buy and verify expiry date of package 
					// if expiry date is today then this cron job will execute by default and remmove the package access and other dependent things
					// 1. get user membership plan details that is active and compare the expiry date with today.
					// 2. if expiry date crossed then this will execute and package will not run annymore.
				}
			})
		} catch (error) {
			console.log(error)
		}
	});
}



const returnOfInvestment = () => {

	let task = cron.schedule('27 1 * * *', async() => {
		try {
			const users = await getAllUsers();
			users.forEach((user) => {
				if(user?.activated){
					//then check membership plans who buy and verify expiry date of package 
					// if expiry date is today then this cron job will execute by default and remmove the package access and other dependent things
					// 1. get user membership plan details that is active and compare the expiry date with today.
					// 2. if expiry date crossed then this will execute and package will not run annymore.
				}
			})
		} catch (error) {
			console.log(error)
		}
	});
}





module.exports = {checkMembershipStatus,returnOfInvestment}