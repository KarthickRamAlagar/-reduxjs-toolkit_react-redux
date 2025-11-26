// Step :1 combine All reducers into root reducer
// step :2 Presist config settings
// Step:3 creation of presist reducer
// step:4 Configure store with presist reducer
// Step:5 Presist entier  Store  and export
// Export Store

import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import userFetchReducer from "../slices/userFetchSlice";
import userPostReducer from "../slices/userPostSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const rootReducer = combineReducers({
  userInfo: userReducer, // storing datas from component -> Redux store
  userFetchInfo: userFetchReducer, // fetching data from API -> Redux store
  userPostInfo: userPostReducer, // posting data to API -> Redux store
});

const presistConfig = {
  key: "root",
  storage,
  whitelist: ["userInfo"],
  blacklist: ["userFetchInfo", "userPostInfo"], // alternative: specify slices NOT to persist
};

const presistReducer = persistReducer(presistConfig, rootReducer);

const store = configureStore({
  reducer: presistReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
