import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import userFetchReducer from "../slices/userFetchSlice";
import userPostReducer from "../slices/userPostSlice";
const store = configureStore({
  reducer: {
    userInfo: userReducer, // storing datas from component -> Redux store
    userFetchInfo: userFetchReducer, // fetching data from API -> Redux store
    userPostInfo: userPostReducer, // posting data to API -> Redux store
  },
});
export default store;

// Without Presisting Datas in Redux Store
// npm i @reduxjs/toolkit react-redux react-router-dom react-hook-form zod react=persist