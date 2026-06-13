require("dotenv").config();
const nodemailer = require("nodemailer");
const ENV = require("../lib/env");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: ENV.EMAIL_USER,
    clientId: ENV.CLIENT_ID,
    clientSecret: ENV.CLIENT_SECRET,
    refreshToken: ENV.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages, success:", success);
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Your Name" <${ENV.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

async function sendRegistrationEmail(to, name) {
  const subject = "Welcome to Bank Ledger!";
  const text = `Hello ${name},\n\nThank you for registering with Bank Ledger. We're excited to have you on board!`;
  const html = `<p>Hello ${name},</p><p>Thank you for registering with <strong>Bank Ledger</strong>. We're excited to have you on board!</p>`;
  await sendEmail(to, subject, text, html);
}

module.exports = { sendRegistrationEmail };
