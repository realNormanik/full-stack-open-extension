const STORAGE_KEY = "loggedBlogappUser";

export const getUser = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const user = stored ? JSON.parse(stored) : null;
    return user && user.token ? user : null;
  } catch {
    return null;
  };
};

export const saveUser = (user) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
};

export const removeUser = () => {
  window.localStorage.removeItem(STORAGE_KEY);
};
