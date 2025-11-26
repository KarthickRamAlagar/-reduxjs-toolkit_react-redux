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

    //  Before Dispatch
    console.log(" Before Dispatch (Form Inputs):", formInputs);

    //  Dispatch Thunk (POST API)
    const resultAction = dispatch(postUsersData(formInputs));

    //  After Dispatch
    console.log(" After Dispatch (Result Action):", resultAction);

    //  Updated Redux Store state (via useSelector)
    console.log("🧠 Updated Redux Store:", users);

    // resetting the user form
    setFormInputs({
      name: "",
      age: "",
      email: "",
      contact: "",
    });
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
