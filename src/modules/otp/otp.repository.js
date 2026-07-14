import OTP from "./otp.model.js";

export const createOTP = async (data) => {
    return await OTP.create(data);
};

export const findOTP = async (
    email,
    otp,
    purpose
) => {

    return await OTP.findOne({
        email,
        otp,
        purpose,
        verified: false
    });

};

export const markOTPVerified = async (id) => {

    return await OTP.findByIdAndUpdate(
        id,
        {
            verified: true
        },
        {
            new: true
        }
    );

};

export const deleteOTP = async (id) => {

    return await OTP.findByIdAndDelete(id);

};