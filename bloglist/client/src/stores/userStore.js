import { create } from "zustand";

import loginService from "../services/login";
import { getUser, saveUser, removeUser } from "../services/persistentUser";

const useUserStore = create((set) => ({
  user: getUser(),
  login: async (credentials) => {
    const user = await loginService.login(credentials);
    saveUser(user);
    set({ user });
    return user;
  },
  logout: () => {
    removeUser();
    set({ user: null });
  },
}));

export default useUserStore;
