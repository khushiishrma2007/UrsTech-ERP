import RefreshToken from "./refreshToken.model.js";

export const saveRefreshToken = async (data) => {
    return await RefreshToken.create(data);
};

export const findRefreshToken = async (token) => {

    return await RefreshToken.findOne({
        token,
        revoked: false
    });

};

export const revokeRefreshToken = async (token) => {

    return await RefreshToken.findOneAndUpdate(
        {
            token
        },
        {
            revoked: true
        }
    );

};

export const revokeAllRefreshTokens = async (userId) => {

    return await RefreshToken.updateMany(
        {
            user: userId
        },
        {
            revoked: true
        }
    );

};