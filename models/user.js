const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    Fullname: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePic: { type: String, default: "" }, 
    phoneNumber:{type:Number},
    videos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }],
    blogPosts: [{ type: mongoose.Schema.Types.ObjectId, ref: "BlogPost" }],
    otp: {type: Number },
    otpexpire: {type: Date }
  },
  { timestamps: true }
);
const User = mongoose.model("User", userSchema);

module.exports = User
