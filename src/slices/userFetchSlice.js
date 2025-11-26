import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async Thunk for fetching users from API
export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const URL = "https://jsonplaceholder.typicode.com/users";
  const response = await fetch(URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  const data = await response.json();
  return data;
});

// step :1 Creation of INitail State
const initialState = {
  users: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

// step :2 Creation of Slice
export const userSlice = createSlice({
  name: "posts",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

// step :3 Export Actions and Reducer
export default userSlice.reducer;
