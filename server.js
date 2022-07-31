const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require("cors");
const connectDB = require("./config/db");
const cookie = require('cookie-parser')
const helmet  = require("helmet")



const authRoute = require('./routes/auth')





const app = express();
app.use(morgan("dev"));
app.use(helmet())
app.use(cookie())
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ extended: false }));
dotenv.config({ path: ".env" });

connectDB();





app.use('/api/v1/auth', authRoute)






const PORT = process.env.PORT || 8001;



app.listen(PORT, () => {
  console.log(
    `Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow
      .bold
  );
});




