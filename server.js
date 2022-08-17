process.env.TZ = 'Asia/karachi'
const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require("cors");
const connectDB = require("./config/db");
const cookie = require('cookie-parser')
const helmet = require("helmet")
const cron = require('node-cron')


const authRoute = require('./routes/auth')
const userRoute = require('./routes/user')
const fundRoute = require('./routes/fund');
const membershipRoute = require('./routes/membership')
const accountRoute = require('./routes/account')
const adminRoute = require('./routes/admin');
const historyRoute = require('./routes/history');
const withdrawRoute = require('./routes/withdraw');
const supportRoute = require('./routes/support');





const socketActions = require('./utils/users');
const Account = require("./models/Account");
let currentDate = new Date('2022-08-07T11:50:30.425Z');

const timestamp = currentDate.getTime();
console.log(timestamp); // 👉️ 165839613182

const app = express();
app.use(morgan("dev"));
app.use(helmet())
app.use(cookie())
app.use(cors({
	origin: ['http://localhost:3000', 'https://www.thefirstchoice.org','https://thefirstchoice.org','https://admin.thefirstchoice.org'],
	credentials: true,
}));
app.use(express.json({extended: false}));
dotenv.config({path: ".env"});
app.enable('trust proxy')
connectDB();



app.use(express.static('public'));

app.use('/images', express.static(__dirname + '/images'));

app.use('/api/v1/auth', authRoute)
app.use('/api/v1/user', userRoute)
app.use('/api/v1/fund', fundRoute)
app.use('/api/v1/membership', membershipRoute)
app.use('/api/v1/account', accountRoute)
app.use('/api/v1/admin', adminRoute)
app.use('/api/v1/history', historyRoute)
app.use('/api/v1/withdraw', withdrawRoute)
app.use('/api/v1/support', supportRoute)



// var task = cron.schedule('* * * * * *', () =>  {
//     console.log('will execute every minute until stopped');
// 	setTimeout(() => {
// 		task.stop()
// 	},5000)
// });

const nDate = new Date()
  
  console.log(nDate);

const PORT = process.env.PORT || 8000;


const server = app.listen(PORT, () => {
	console.log(
		`Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow
			.bold
	);
});

const io = require("./utils/socket").init(server);


io.on("connection", (socket) => {

	io.emit("userConnected", {msg: "Connected"});

	socket.on("info", async (data) => {

		let id = data._id;
		let socketId = socket.id


		let userSocketIdExist = socketActions.findUserBySocketId(socketId);
		let userIdExist = socketActions.findUserById(id);
		if (!userSocketIdExist && !userIdExist) {
			socketActions.addUser({id, socket_id: socketId});
		}

	});





	socket.on("disconnect", async function () {
		let index = socketActions.findIndex(socket.id)
		socketActions.removeUser(index)
	});
});




