import bcrypt from "bcrypt";

export const verifyPassword = async (
    password,
    hashedPassword
) => {

    return await bcrypt.compare(
        password,
        hashedPassword
    );

};