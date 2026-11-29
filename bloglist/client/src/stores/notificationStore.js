import { create } from "zustand";

let timeoutId = null;

const useNotificationStore = create((set) => ({
  notification: null,
  // type is either "success" or "error"
  setNotification: (message, type = "success", seconds = 5) => {
    clearTimeout(timeoutId);
    set({ notification: { message, type } });
    timeoutId = setTimeout(() => set({ notification: null }), seconds * 1000);
  },
}));

export default useNotificationStore;
