import User from "../model/user";
export const CreateUserService = async (
  firstname: string,
  lastname: string,
  email: string,
  username: string,
  password: string,
  gender: string,
  date_of_birth: Date
) => {
  try {
    const newUser = await User.create({
      firstname,
      lastname,
      email,
      username,
      password,
      gender,
      date_of_birth,
    });
    return newUser;
  } catch (err: any) {
    throw err;
  }
};
