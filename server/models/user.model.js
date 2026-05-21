import mongoose from 'mongoose';
import env from '../configs/env.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
      maxlength: 50,
      minlength: 3,
      validate: {
        validator: function (v) {
          return /^[a-z0-9]+$/.test(v);
        },
        message: 'Invalid username',
      },
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: function (v) {
          return /^\S+@\S+\.\S+$/.test(v);
        },
        message: 'Invalid email address',
      },
    },
    hashed_password: {
      type: String,
      required: true,
    },
    refresh_token: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('hashed_password')) return;

  this.hashed_password = await bcrypt.hash(this.hashed_password, 10);
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.hashed_password);
};

userSchema.methods.generateAccessToken = async function () {
  const token = jwt.sign({ _id: this._id }, env.ACCESS_TOKEN_SECRET, {
    expiresIn: env.ACCESS_TOKEN_EXPIRY,
  });
  return token;
};

userSchema.methods.generateRefreshToken = async function () {
  const token = jwt.sign({ _id: this._id }, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRY,
  });
  this.refreshToken = token;
  await this.save();
  return token;
};

export default mongoose.model('User', userSchema);
