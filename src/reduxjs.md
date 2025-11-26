# Reduxjs - Complete Docmentation

 ## Reduxjs_Architecture
![Reduxjs_Architecture](../public/reduxjs_Architecture.png) 

## Topics to cover for Freshers
<p align='center'>
<li>Creation of Presist Store</li>
<li>Creation of Slice</li>
<li>How to Access data from Store inside the component</li>
<li>How to send the Data from the component to Store</li>
<li>How to  perform API fetch by using createAsyncThunk() Middleware</li>
<li>How to perform </li>
<li>How to write extraReducers with builder object with return parameters of createAsyncThunk() Method </li>
<li>How to send data to Backend Systems via APIs through redux Asynchronus Operation</li>
<li>How to debugg the Global State by using Redux Dev Tool Chrome Extension</li>
</p>

---

## Folder Structure
<ul>
 <li>store - inside src folder to keep the global store file.</li>
 <li>slices - inside src folder to keep the  slice files.</li>
</ul>



## store with redux-resist
```bash
npm install @reduxjs/toolkit react-redux react-presist
```

<ul>
 <li> @reduxjs/toolkit - Core Redux .</li>
 <li>react-redux - Acts as a bridge b/w Redux and React Functional components</li>
</ul>

### Presist Store
<ul>
<li><h4>Presist - Keeping the data of the global state to alive even though after refreshing, after closing tabs etc,.</h4></li> 
<li><h4>Which is alternative for manual setup like Local or Session Storages which does not Support ReHydration Process</h4></li>
<li><h3>Note:</h3><h4>react-presist requires some configuration compared to Local storage</h4></li>
</ul>

## Steps to create Presist Store 
<h2>It contains 5 steps</h2>
<ul>
 <li> Step :1 Combine all the reducer into combine reducers</li>
 <li> Step :2 Configure Presist Setting as Object with properties like
    <ul><li>key</li><li>storage</li><li>whitelist</li><li>blacklist</li></ul>
 </li>
 <li> Step :3 Create PresistReducer with combination of presistConfig and rootReducer</li>
 <li> Step: 4 Create Store by using configureStore() Method and give the reducer with value of PresistReducer and define MiddleWare for serialization</li>
 <li> Step :5 Presist the entier Store by using persistStore() Method and export store as default</li>
</ul>

```bash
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
```
---
## How to create Slice - 4 Steps

<ul>
 <li>Step:1 Creation of InitialObject -> which contain  declaration of the  global state with initial condition </li>
 <li>Step:2 Creation  and export of Slice with help of createSlice() Method which contains object with properties like
   <ul><li>name of the slice</li><li>initailstate</li><li>reducers -> which will contains many reducers</li></ul>
 </li>
 <li>Step:3 Export that reducer fns  with the help of exported Slice variable.actions.</li>
 <li>Step:4 Export that reducer  with the help of exported Slice variable.reducers as default export.</li>
</ul>

```bash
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
    addUsers: (state, action) => {
      state.users = [...state.users, action.payload];
    },
    removeUsers: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload.id);
    },
    updateUsers: (state, action) => {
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
```
---
## How to Access & Send the data from & to Store and Components
<p>Access the data - by using <strong>useSelector()</strong></p> 
<p>Send the Datas - by using <strong>useDispatch()</strong></p>

```bash
# Accessing Data
import React from "react";
import "./UserCard.css";
import { useDispatch, useSelector } from "react-redux";
import { removeUsers } from "../../slices/userSlice";

const UserCard = () => {
  const dispatch = useDispatch();

  // Getting Data from Redux store
  const users = useSelector((state) => state.userInfo.users);

  // Dispatching the SAction to store to trigger reducer
  const DeleteUser = (index) => {
    dispatch(removeUsers(index));
  };

  return (
    <>
      <div className="layout">
        {users?.map((user, index) => (
          <div className="user-card" key={index}>
            <h3>User Information</h3>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Age:</strong> {user.age}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Contact:</strong> {user.contact}
            </p>
            <button type="button" onClick={() => DeleteUser(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default UserCard;

```
```bash
# Sending the data to store
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUsers } from "../../slices/userSlice";
import { postUsersData } from "../../slices/userPostSlice";

const HomePage = () => {
  const dispatch = useDispatch();

  // Access Redux state for after dispatch check
  const { users, status, error } = useSelector((state) => state.userPostInfo);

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
        // console.log("All fields filled:", formInputs);
      }, 500); // 500ms debounce

      return () => clearTimeout(debounceTimer); // cleanup
    }
  }, [formInputs]);

  // Sending Datas to Redux Store while clicking submit buttton
  const addUser = async (e) => {
    e.preventDefault();

    dispatch(addUsers(formInputs)); //  Storing data in Redux store from component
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

export default HomePage;
```
---