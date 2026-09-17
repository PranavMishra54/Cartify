const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "user",
  },
  phoneNumber: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 10,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  otp: {
    type: String,
    default: null,
  },
  otpExpiry: {
    type: Date,
    default: null,
  },
});

UserSchema.statics.createPassword = function (password) {
  return {
    password: bcrypt.hashSync(password, 12),
  };
};

UserSchema.methods.toSafeJSON = function () {
  return {
    id: this._id,
    _id: this._id,
    username: this.username,
    email: this.email,
    phoneNumber: this.phoneNumber,
    role: this.role,
    isVerified: this.isVerified,
  };
};

const User = mongoose.model("User", UserSchema);
module.exports = User;
