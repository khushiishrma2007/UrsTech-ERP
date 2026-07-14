import LoginHistory from "./loginHistory.model.js";

export const createLoginHistory = async (data) => {

    return await LoginHistory.create(data);

};

export const updateLogoutTime = async (id) => {

    return await LoginHistory.findByIdAndUpdate(
        id,
        {
            logoutTime: new Date()
        }
    );

};