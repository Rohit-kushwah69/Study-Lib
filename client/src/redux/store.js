import { configureStore } from "@reduxjs/toolkit";
import adminAuthReducer from "./features/adminAuth/adminAuthSlice";
import { adminAuthApi } from "./features/adminAuth/adminAuthApi";

export const store = configureStore({
  reducer: {
    adminAuth: adminAuthReducer,
    [adminAuthApi.reducerPath]: adminAuthApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false })
      .concat(adminAuthApi.middleware),
});
