import api from "@/lib/axios";

export const authService = {
  signUp: async (username, password, displayName) => {
    const res = await api.post(
      "/auth/signup",
      {
        username,
        password,
        displayName,
      },
      { withCredentials: true },
    );
    return res.data;
  },
  signIn: async (username, password) => {
    const res = await api.post(
      "/auth/signin",
      {
        username,
        password,
      },
      { withCredentials: true },
    );
    return res.data;
  },
};
