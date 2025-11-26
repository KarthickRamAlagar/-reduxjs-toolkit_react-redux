import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Async Thunk for sending users Datas to  backend via API
export const postUsersData = createAsyncThunk(
  "users/postUsers",
  async (newUserDatas) => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUserDatas),
    });
    if (!response.ok) {
      throw new Error("Failed to post user data");
    }

    const data = await response.json();
    return data;
  }
);

// Step :1 Creation of initial State
const initialState = {
  users: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

//Step :2 Creation of slice

export const userPostSlice = createSlice({
  name: "postUsers",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postUsersData.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(postUsersData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = [...state.users, action.payload];
        console.log("Posted user data:", state.users);
      })
      .addCase(postUsersData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

// Step :3 Export Actions and Reducer
export default userPostSlice.reducer;
