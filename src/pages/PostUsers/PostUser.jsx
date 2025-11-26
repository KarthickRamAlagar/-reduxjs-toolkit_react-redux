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
