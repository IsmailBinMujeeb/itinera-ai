import userModel from '../models/user.model.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import setAuthCookies from '../utils/setAuthCookies.js';

export const registerUser = async (req, res) => {
    const { email, password, name } = req.body;

    const isUserExist = await userModel.exists({ email });
    if (isUserExist) {
        throw ApiError.CONFLICT('User already exists');
    }

    const user = await userModel.create({ email, hashed_password: password, name });

    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    setAuthCookies(res, { accessToken, refreshToken });

    return res
        .status(201)
        .json(new ApiResponse(201, 'User registered successfully', { accessToken, refreshToken }));
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
        throw ApiError.UNAUTHORIZED('Invalid email or password');
    }

    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    setAuthCookies(res, { accessToken, refreshToken });

    return res
        .status(200)
        .json(new ApiResponse(200, 'User logged in successfully', { accessToken, refreshToken }));
};

export const logoutUser = async (req, res) => {
    const incomingRefreshToken =
        req.cookies.refreshToken || req.headers['authorization'].split(' ')[1];

    if (!incomingRefreshToken) {
        throw ApiError.UNAUTHORIZED('Unauthorized');
    }

    await userModel.findOneAndUpdate(
        { refresh_token: incomingRefreshToken },
        { $unset: { refresh_token: 1 } }
    );

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    res.status(200).json(new ApiResponse(200, 'User logged out successfully'));
};

export const refreshAccessToken = async (req, res) => {
    const incomingRefreshToken =
        req.cookies.refreshToken || req.headers['authorization'].split(' ')[1];

    if (!incomingRefreshToken) {
        throw ApiError.UNAUTHORIZED('Unauthorized');
    }

    const user = await userModel.findOne({ refresh_token: incomingRefreshToken });

    if (!user) {
        throw ApiError.UNAUTHORIZED('Invalid refresh token');
    }

    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    setAuthCookies(res, { accessToken, refreshToken });

    res.status(200).json(
        new ApiResponse(200, 'Access token refreshed successfully', { accessToken, refreshToken })
    );
};

export const me = async (req, res) => {
    const user = await userModel
        .findOne({ _id: req.user._id })
        .select('-hashed_password -refresh_token');

    if (!user) {
        throw ApiError.NOT_FOUND('User not found');
    }

    res.status(200).json(new ApiResponse(200, 'User retrieved successfully', user));
};
