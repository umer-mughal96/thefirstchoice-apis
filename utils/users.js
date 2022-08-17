const connectedUsers = [];

const findUserById = (payload) => {
	return connectedUsers.find((user) => user.id == payload);
};

const findUserBySocketId = (socketId) => {
	return connectedUsers.find((user) => user.socket_id == socketId);

};

const addUser = (obj) => {
	connectedUsers.push(obj);
	return connectedUsers
};

const updateUser = (obj, index) => {
	connectedUsers[index] = obj;
};

const removeUser = (index) => {
	connectedUsers.splice(index, 1);
	console.log("🚀 ~ file: users.js ~ line 23 ~ removeUser ~ connectedUsers", connectedUsers)

};

const findIndex = (socketId) => {
	return connectedUsers.findIndex((user) => user.socket_id == socketId);


};

const calculateValues = (array) => {
	return array.reduce(function (accumulator, curValue) {
        console.log("🚀 ~ file: users.js ~ line 35 ~ curValue", curValue)
		return accumulator + curValue.amount

	}, 0)
};

module.exports = {
	findUserById,
	findUserBySocketId,
	connectedUsers,
	findIndex,
	addUser,
	updateUser,
	removeUser,
	calculateValues
};
