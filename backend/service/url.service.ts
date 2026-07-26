// the logic is carried out here

import { User, IUser } from "../models/user";
import { harshPassword, ismatched } from "../utils/bcrypt";
import { createToken } from "../utils/createToken";

const UrlService = {
  registeruser: async (
    username: string,
    email: string,
    password: string
  ): Promise<IUser | string> => {
    try {
      if (!username || !email || !password) {
        return "Fields cannot be empty";
      }

      // Check if username OR email already exists
      const existing = await User.findOne({
        $or: [{ username }, { email }],
      });

      if (existing) {
        return "User already exists";
      }

      const hashed = await harshPassword(password);

      const user = new User({
        username,
        email,
        password: hashed,
      });

      await user.save();

      return user;
    } catch (error) {
      console.error(error);
      return "Something went wrong";
    }
  },

  loginUser: async (username: string, password: string) => {
    try {
      if (!username ||! password) {
        return "Fields cannot be empty";
      }

      const existing = await User.findOne({ username });

      if (!existing) {
        return "User does not exist";
      }


      const isMatched = await ismatched(password, existing.password);

      if (!isMatched) {
        return "Password is incorrect";
      }

      const { password: _, ...userWithoutPassword } = existing.toObject();
      const token = createToken({ id: existing._id });
      return {
        token,
        user: userWithoutPassword,
      };
    } catch (error) {
      console.error(error);
      return "Something went wrong";
    }
  },
};

export default UrlService;


