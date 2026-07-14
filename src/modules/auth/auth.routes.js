import express from "express";

import * as authController from "./auth.controller.js";

import validate from "../../common/middlewares/validation.middleware.js";

import {
    registerSchema,
    loginSchema,
    verifyEmailSchema,
    forgotPasswordSchema,
    verifyResetOtpSchema,
    resetPasswordSchema,
    changePasswordSchema,
    verifyChangePasswordOtpSchema,
    refreshTokenSchema
} from "./auth.validator.js";

import authMiddleware from "../../common/middlewares/auth.middleware.js";

const router = express.Router();

router.post(
    "/register",
    validate(registerSchema),
    authController.register
);

router.post(
    "/verify-email",
    validate(verifyEmailSchema),
    authController.verifyEmail
);

router.post(
    "/login",
    validate(loginSchema),
    authController.login
);

router.post(
    "/refresh-token",
    validate(refreshTokenSchema),
    authController.refreshToken
);

router.post(
    "/logout",
    authMiddleware,
    authController.logout
);

router.post(
    "/forgot-password",
    validate(forgotPasswordSchema),
    authController.forgotPassword
);

router.post(
    "/verify-reset-otp",
    validate(verifyResetOtpSchema),
    authController.verifyResetOTP
);

router.post(
    "/reset-password",
    validate(resetPasswordSchema),
    authController.resetPassword
);

router.post(
    "/change-password",
    authMiddleware,
    validate(changePasswordSchema),
    authController.changePassword
);

router.post(
    "/verify-change-password-otp",
    authMiddleware,
    validate(verifyChangePasswordOtpSchema),
    authController.verifyChangePasswordOTP
);

router.post(
    "/logout-all-devices",
    authMiddleware,
    authController.logoutAllDevices
);

export default router;