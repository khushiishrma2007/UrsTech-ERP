import bcrypt from "bcrypt";
import env from "../../config/env.js";

export const hashPassword = async (password) => {

    return await bcrypt.hash(
        password,
        env.BCRYPT_SALT_ROUNDS
    );

};