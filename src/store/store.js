import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.js";

export const store = configureStore({
  reducer: { auth: authReducer },
});

store.subscribe(() => {
  const user = store.getState().auth.user;
  try {
    if (user?.role === "admin") {
      localStorage.setItem("datenexa-admin-profile", JSON.stringify(user));
      if (user.displayName || user.avatar)
        localStorage.setItem(
          "datenexa-admin-preferences",
          JSON.stringify({
            email: user.email,
            displayName: user.displayName,
            avatar: user.avatar || "",
          }),
        );
    } else localStorage.removeItem("datenexa-admin-profile");
  } catch {
    /* Storage may be disabled; the server session remains authoritative. */
  }
});
