import User from "./user.model.js";

export const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

export const findUserByEmployeeId = async (employeeId) => {
    return await User.findOne({ employeeId });
};

export const findUserById = async (id) => {
    return await User.findById(id);
};

export const createUser = async (data) => {
    return await User.create(data);
};

export const updateUser = async (id, data) => {
    return await User.findByIdAndUpdate(
        id,
        data,
        {
            new: true
        }
    );
};

export const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};
