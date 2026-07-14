import Joi from "joi";

export const registerSchema = Joi.object({

    employeeId: Joi.string()
        .trim()
        .uppercase()
        .required(),

    firstName: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    lastName: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    phone: Joi.string()
        .pattern(/^[6-9]\d{9}$/)
        .required(),

    password: Joi.string()
        .min(8)
        .max(30)
        .pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
        )
        .required(),

    role: Joi.string()
        .valid(
            "Founder",
            "System Admin",
            "HR",
            "Department Head",
            "Project Manager",
            "Team Lead",
            "Employee"
        )
        .required()

});

export const loginSchema = Joi.object({

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .required()

});

export const verifyEmailSchema = Joi.object({

    email: Joi.string()
        .email()
        .required(),

    otp: Joi.string()
        .length(6)
        .required()

});

export const forgotPasswordSchema = Joi.object({

    email: Joi.string()
        .email()
        .required()

});

export const verifyResetOtpSchema = Joi.object({

    email: Joi.string()
        .email()
        .required(),

    otp: Joi.string()
        .length(6)
        .required()

});

export const resetPasswordSchema = Joi.object({

    email: Joi.string()
        .email()
        .required(),

    otp: Joi.string()
        .length(6)
        .required(),

    password: Joi.string()
        .min(8)
        .max(30)
        .pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
        )
        .required(),

    confirmPassword: Joi.string()
        .valid(Joi.ref("password"))
        .required()
        .messages({
            "any.only": "Passwords do not match"
        })

});

export const changePasswordSchema = Joi.object({

    oldPassword: Joi.string()
        .required(),

    newPassword: Joi.string()
        .min(8)
        .max(30)
        .pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
        )
        .required(),

    confirmPassword: Joi.string()
        .valid(Joi.ref("newPassword"))
        .required()
        .messages({
            "any.only": "Passwords do not match"
        })

});

export const verifyChangePasswordOtpSchema = Joi.object({

    otp: Joi.string()
        .length(6)
        .required()

});

export const refreshTokenSchema = Joi.object({

    refreshToken: Joi.string()
        .required()

});