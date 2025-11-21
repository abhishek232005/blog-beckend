const nodemailer = require("nodemailer");

const transport = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: "abhishekgwala2005@gmail.com",
    pass: "exuv fgjs fycv xlbh", // Gmail App Password (not normal password)
  },
});

const sendmaile = async (to, subject, otp) => {
  try {
    const gmail = await transport.sendMail({
      from: '"Abhishek" <abhishekgwala2005@gmail.com>', // Sender
      to: to,                                        // Receiver
      subject: subject,                              // Subject
      html: `<h2>Password Reset OTP</h2>
             <p>Your OTP is: <b style="font-size:18px;">${otp}</b></p>
             <p>This OTP is valid for 2 minutes.</p>`,
      text: `Your OTP is ${otp}`, // plain text fallback
    });

    console.log("✅ Mail Sent:", gmail.messageId);
    return gmail;
  } catch (error) {
    console.error("❌ Mail Error:", error);
    throw error;
  }
};

module.exports = sendmaile;