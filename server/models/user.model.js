import mongoose from 'mongoose';
import env from '../configs/env.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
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
    this.refresh_token = token;
    await this.save();
    return token;
};

export default mongoose.model('User', userSchema);
