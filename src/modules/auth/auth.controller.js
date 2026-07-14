import * as authService from "./auth.service.js";

export const register = async (req, res, next) => {
    try {
        const result = await authService.registerService(req.body);

        return res.status(201).json(result);

    } catch (error) {
        next(error);
    }
};

export const verifyEmail = async (req, res, next) => {
    try {

        const result = await authService.verifyEmailService(req.body);

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {

        const result = await authService.loginService(req.body);

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const refreshToken = async (req, res, next) => {
    try {

        const result = await authService.refreshTokenService(
            req.body.refreshToken
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const logout = async (req, res, next) => {
    try {

        const result = await authService.logoutService(
            req.body.refreshToken
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const forgotPassword = async (req, res, next) => {
    try {

        const result = await authService.forgotPasswordService(
            req.body.email
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const verifyResetOTP = async (req, res, next) => {
    try {

        const result = await authService.verifyResetOTPService(
            req.body.email,
            req.body.otp
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const resetPassword = async (req, res, next) => {
    try {

        const result = await authService.resetPasswordService(
            req.body
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const changePassword = async (req, res, next) => {
    try {

        const result = await authService.changePasswordService(
            req.user.id,
            req.body.oldPassword,
            req.body.newPassword
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

export const verifyChangePasswordOTP = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await authService.verifyChangePasswordOTPService(
                req.user.id,
                req.body.otp,
                req.body.newPassword
            );

        return res.status(200).json(result);

    } catch (error) {

        next(error);

    }

};

export const logoutAllDevices = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await authService.logoutAllDevicesService(
                req.user.id
            );

        return res.status(200).json(result);

    } catch (error) {

        next(error);

    }

};