import dotenv from "dotenv";

dotenv.config();

const env = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,

    MONGO_URI: process.env.MONGO_URI,

    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,

    ACCESS_TOKEN_EXPIRES: process.env.ACCESS_TOKEN_EXPIRES,
    REFRESH_TOKEN_EXPIRES: process.env.REFRESH_TOKEN_EXPIRES,

    EMAIL_HOST: process.env.EMAIL_HOST,
    EMAIL_PORT: process.env.EMAIL_PORT,
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,

    OTP_EXPIRE_MINUTES: process.env.OTP_EXPIRE_MINUTES,

    BCRYPT_SALT_ROUNDS: Number(process.env.BCRYPT_SALT_ROUNDS)
};

export default env;