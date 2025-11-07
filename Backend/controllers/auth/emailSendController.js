import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendVerificationEmail = (to, token,state) => {
  console.log(to);

  // const link = `http://localhost:2000/auth/verify-email?token=${token}`;
  const link = `http://localhost:2000/auth/verify-email?token=${token}&state=${encodeURIComponent(state)}`;

  console.log(link);
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Verify your Email",
    html: `<p>Click the link to verify your email: <a href="${link}">${link}</a></p>`,
  };

  return transporter.sendMail(mailOptions);
};

export const sendForgotPassEmail = (to, token) => {
  const link = `http://localhost:2000/newPassword`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Verify your Email",
    html: `<p>Click the link to if u are trying to change ur password: <a href="${link}">${link}</a></p>`,
  };

  return transporter.sendMail(mailOptions);
};

