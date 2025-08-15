import bcrypt from "bcrypt";

export const hashPassword = async (plainPassword) => {
  const hashMyPassword = bcrypt.hash(plainPassword, 10);
  return hashMyPassword;
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
