import jwt from "jsonwebtoken";

import env from "../../config/env.js";

import { hashPassword } from "../../common/utils/hashPassword.js";
import { verifyPassword } from "../../common/utils/verifyPassword.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../../common/utils/generateTokens.js";

import { generateOTP } from "../../common/utils/generateOTP.js";
import { sendEmail } from "../../common/utils/sendEmail.js";
import { OTP_PURPOSE } from "../../common/utils/constants.js";

import {
    findUserByEmail,
    findUserByEmployeeId,
    findUserById,
    createUser,
    updateUser
} from "../user/user.repository.js";

import {
    createOTP,
    findOTP,
    markOTPVerified,
    deleteOTP
} from "../otp/otp.repository.js";

import {
    saveRefreshToken,
    findRefreshToken,
    revokeRefreshToken,
    revokeAllRefreshTokens
} from "../refreshToken/refreshToken.repository.js";

import {
    createLoginHistory
} from "../loginHistory/loginHistory.repository.js";



export const registerService = async (payload) => {

    const {
        employeeId,
        firstName,
        lastName,
        email,
        phone,
        password,
        role
    } = payload;

    const existingEmail = await findUserByEmail(email);

    if (existingEmail)
        throw new Error("Email already exists");

    const existingEmployee = await findUserByEmployeeId(employeeId);

    if (existingEmployee)
        throw new Error("Employee ID already exists");

    const hashedPassword = await hashPassword(password);

    const user = await createUser({
        employeeId,
        firstName,
        lastName,
        email,
        phone,
        password: hashedPassword,
        role
    });

    const otp = generateOTP();

    console.log("================================");
    console.log("EMAIL:", email);
    console.log("OTP:", otp);
    console.log("================================");

    await createOTP({

        user: user._id,

        email,

        otp,

        purpose: OTP_PURPOSE.EMAIL_VERIFICATION,

        expiresAt: new Date(
            Date.now() + 5 * 60 * 1000
        )

    });

    await sendEmail(

        email,

        "Verify Your Email",

        `
        <h2>Welcome to UrsTech ERP</h2>

        <h3>Your OTP is:</h3>

        <h1>${otp}</h1>

        <p>Expires in 5 minutes.</p>
        `
    );

    return {

        success: true,

        message:
            "Registration Successful. Verify Email."

    };

};



export const verifyEmailService = async (payload) => {

    const {

        email,

        otp

    } = payload;

    const otpRecord = await findOTP(

        email,

        otp,

        OTP_PURPOSE.EMAIL_VERIFICATION

    );

    if (!otpRecord)
        throw new Error("Invalid OTP");

    if (otpRecord.expiresAt < new Date())
        throw new Error("OTP Expired");

    await updateUser(

        otpRecord.user,

        {

            isEmailVerified: true

        }

    );

    await markOTPVerified(
        otpRecord._id
    );

    await deleteOTP(
        otpRecord._id
    );

    return {

        success: true,

        message:
            "Email Verified Successfully"

    };

};



export const loginService = async (payload) => {

    const {

        email,

        password

    } = payload;

    const user = await findUserByEmail(email);

    if (!user)
        throw new Error("Invalid Email");

    if (!user.isEmailVerified)
        throw new Error(
            "Email not verified"
        );

    if (!user.isActive)
        throw new Error(
            "Account Disabled"
        );

    const validPassword =
        await verifyPassword(
            password,
            user.password
        );

    if (!validPassword)
        throw new Error(
            "Invalid Password"
        );

    const accessToken =
        generateAccessToken({

            id: user._id,

            email: user.email,

            role: user.role

        });

    const refreshToken =
        generateRefreshToken({

            id: user._id

        });

    await saveRefreshToken({

        user: user._id,

        token: refreshToken,

        expiresAt:
            new Date(
                Date.now() +
                7 * 24 * 60 * 60 * 1000
            )

    });

    await createLoginHistory({

        user: user._id,

        status: "SUCCESS"

    });

    return {

        success: true,

        accessToken,

        refreshToken,

        user

    };

};

export const refreshTokenService = async (refreshToken) => {

    const storedToken = await findRefreshToken(refreshToken);

    if (!storedToken) {
        throw new Error("Invalid Refresh Token");
    }

    if (storedToken.revoked) {
        throw new Error("Refresh Token Revoked");
    }

    const payload = jwt.verify(
        refreshToken,
        env.JWT_REFRESH_SECRET
    );

    const accessToken = generateAccessToken({
        id: payload.id,
        email: payload.email,
        role: payload.role
    });

    const newRefreshToken = generateRefreshToken({
        id: payload.id
    });

    await revokeRefreshToken(refreshToken);

    await saveRefreshToken({
        user: payload.id,
        token: newRefreshToken,
        expiresAt: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        )
    });

    return {
        success: true,
        accessToken,
        refreshToken: newRefreshToken
    };
};



export const logoutService = async (refreshToken) => {

    const token = await findRefreshToken(refreshToken);

    if (!token) {
        throw new Error("Invalid Refresh Token");
    }

    await revokeRefreshToken(refreshToken);

    return {
        success: true,
        message: "Logout Successful"
    };
};



export const logoutAllDevicesService = async (userId) => {

    const user = await findUserById(userId);

    if (!user) {
        throw new Error("User Not Found");
    }

    await revokeAllRefreshTokens(userId);

    return {
        success: true,
        message: "Logged out from all devices"
    };
};

export const forgotPasswordService = async (email) => {

    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("User not found");
    }

    const otp = generateOTP();

    console.log("================================");
    console.log("PASSWORD RESET OTP");
    console.log("EMAIL:", user.email);
    console.log("OTP:", otp);
    console.log("================================");

    await createOTP({
        user: user._id,
        email: user.email,
        otp,
        purpose: OTP_PURPOSE.RESET_PASSWORD,
        expiresAt: new Date(
            Date.now() + 5 * 60 * 1000
        )
    });

    await sendEmail(
        user.email,
        "UrsTech ERP - Password Reset OTP",
        `
        <h2>Password Reset Request</h2>

        <p>Your OTP is:</p>

        <h1>${otp}</h1>

        <p>This OTP expires in 5 minutes.</p>
        `
    );

    return {
        success: true,
        message: "Password reset OTP sent successfully"
    };

};



export const verifyResetOTPService = async (
    email,
    otp
) => {

    const otpRecord = await findOTP(
        email,
        otp,
        OTP_PURPOSE.RESET_PASSWORD
    );

    if (!otpRecord) {
        throw new Error("Invalid OTP");
    }

    if (otpRecord.expiresAt < new Date()) {
        throw new Error("OTP Expired");
    }

    return {
        success: true,
        message: "OTP Verified Successfully"
    };

};



export const resetPasswordService = async (payload) => {

    const {
        email,
        otp,
        password
    } = payload;

    const otpRecord = await findOTP(
        email,
        otp,
        OTP_PURPOSE.RESET_PASSWORD
    );

    if (!otpRecord) {
        throw new Error("Invalid OTP");
    }

    if (otpRecord.expiresAt < new Date()) {
        throw new Error("OTP Expired");
    }

    const hashedPassword = await hashPassword(password);

    await updateUser(
        otpRecord.user,
        {
            password: hashedPassword
        }
    );

    await revokeAllRefreshTokens(
        otpRecord.user
    );

    await markOTPVerified(
        otpRecord._id
    );

    await deleteOTP(
        otpRecord._id
    );

    return {
        success: true,
        message: "Password Reset Successfully"
    };

};

export const changePasswordService = async (
    userId,
    oldPassword,
    newPassword
) => {

    const user = await findUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    const isPasswordValid = await verifyPassword(
        oldPassword,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error("Old password is incorrect");
    }

    const otp = generateOTP();

    await createOTP({
        user: user._id,
        email: user.email,
        otp,
        purpose: OTP_PURPOSE.CHANGE_PASSWORD,
        expiresAt: new Date(
            Date.now() + 5 * 60 * 1000
        )
    });

    await sendEmail(
        user.email,
        "UrsTech ERP - Change Password OTP",
        `
        <h2>Change Password Verification</h2>

        <p>Your OTP is:</p>

        <h1>${otp}</h1>

        <p>This OTP expires in 5 minutes.</p>
        `
    );

    return {
        success: true,
        message: "OTP sent successfully"
    };

};



export const verifyChangePasswordOTPService = async (
    userId,
    otp,
    newPassword
) => {

    const user = await findUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    const otpRecord = await findOTP(
        user.email,
        otp,
        OTP_PURPOSE.CHANGE_PASSWORD
    );

    if (!otpRecord) {
        throw new Error("Invalid OTP");
    }

    if (otpRecord.expiresAt < new Date()) {
        throw new Error("OTP Expired");
    }

    const hashedPassword = await hashPassword(
        newPassword
    );

    await updateUser(
        user._id,
        {
            password: hashedPassword
        }
    );

    await revokeAllRefreshTokens(
        user._id
    );

    await markOTPVerified(
        otpRecord._id
    );

    await deleteOTP(
        otpRecord._id
    );

    return {
        success: true,
        message: "Password Changed Successfully"
    };
};

console.log("AUTH SERVICE LOADED");


