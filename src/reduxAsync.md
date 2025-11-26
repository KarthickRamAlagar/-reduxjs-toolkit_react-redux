# Asynchronous Operations in @redujs/toolkit

## Importance of Asynchronous Operations

<ul>
 <li>Sending datas to backend systems via APIs</li>
 <li>Fetching Datas from Backend Systems via APIs</li>
</ul>

## How to Implement

<p>By use of MiddleWares -> Middlewares is layer b/w dispacted Action & trigger point of Reducer fns. </p>
<P>Where MiddleWare is used to perform some small small logics like adding payload </P>
<p>Which will returns As a Promise with 3 States like pending, fulfilled, rejected</p>

```bash
# Fetching Datas From Backend Systmes via API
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

```

## How to dispatch the Action of these async reducer fns from component

```bas
  const { users, status, error } = useSelector((state) => state.userFetchInfo);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(fetchUsers())
  },[dispatch])
```

### Why dependancy array is dispatch not a async fn

<ul>
<li>dispatch(fetchUsers()) runs once after the first render.</li>
<li>[dispatch] dependency ensures it doesn’t run again unnecessarily.
(React guarantees dispatch is stable, but including it is best practice.)</li>
</ul>

---
```bash
# Sending Datas from Component as a Payload to Backend Systems via APIs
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
```
## How to dispatch the Action of these async reducer fns from component with payload
```bash
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { postUsersData } from "../../slices/userPostSlice";

const PostUsers = () => {
  const dispatch = useDispatch();

  const [formInputs, setFormInputs] = useState({
    name: "",
    email: "",
    age: "",
    contact: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormInputs((prevInputs) => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  // Debounced logging when all fields are filled
  useEffect(() => {
    const allFilled = Object.values(formInputs).every(
      (val) => val.trim() !== ""
    );

    if (allFilled) {
      const debounceTimer = setTimeout(() => {
        console.log("All fields filled:", formInputs);
      }, 500); // 500ms debounce

      return () => clearTimeout(debounceTimer); // cleanup
    }
  }, [formInputs]);

  // Sending Datas to Redux Store while clicking submit buttton to store in backend via API
  const addUser = (event) => {
    event.preventDefault();
    dispatch(postUsersData(formInputs));
  };

  return (
    <div>
      <form>
        <label htmlFor="name">Name:</label>
        <br />
        <input
          name="name"
          type="text"
          id="name"
          value={formInputs.name}
          onChange={handleChange}
        />
        <br />
        <label htmlFor="email">Email:</label>
        <br />
        <input
          name="email"
          type="text"
          id="email"
          value={formInputs.email}
          onChange={handleChange}
        />
        <br />
        <label htmlFor="age">Age:</label>
        <br />
        <input
          name="age"
          type="number"
          id="age"
          value={formInputs.age}
          onChange={handleChange}
        />
        <br />
        <label htmlFor="contact">Contact:</label>
        <br />
        <input
          name="contact"
          type="number"
          id="contact"
          value={formInputs.contact}
          onChange={handleChange}
        />
        <br />
        <button type="submit" onClick={addUser}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default PostUsers;
```
---