require("dotenv").config();

const ENV = {
  PORT: process.env.PORT || 3030,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,

  // this is a send email using google cloud ki service - Nodemailer
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
  USER_EMAIL: process.env.USER_EMAIL,
  REDIRECT_URI: process.env.REDIRECT_URI,
  REFRESH_TOKEN: process.env.REFRESH_TOKEN,
};

module.exports = ENV;
