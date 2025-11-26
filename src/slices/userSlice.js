import { createSlice } from "@reduxjs/toolkit";

//step 1: create initial state
const initialState = {
  users: [],
};

// step2 : Craete Slice
export const userSlice = createSlice({
  name: "users",
  initialState: initialState,
  reducers: {
    addusers: (state, action) => {
      const newUsers = {
        id: Date.now(),
        ...action.payload,
      };
      state.users = [...state.users, newUsers];
    },
    removeusers: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload.id);
    },
    updateusers: (state, action) => {
      state.users = state.users.map((user) =>
        user.id === action.payload.id ? action.payload : user
      );
    },
  },
});

// step 3: Export actions and reducer
export const { addUsers, removeUsers, updateUsers } = userSlice.actions;

// step 4: Export reducer as default
export default userSlice.reducer;
