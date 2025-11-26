import React from "react";
import "./UserCard.css";
import { useDispatch, useSelector } from "react-redux";
import { removeUsers } from "../../slices/userSlice";

const UserCard = () => {
  const dispatch = useDispatch();

  // Getting Data from Redux store
  const users = useSelector((state) => state.userInfo.users);

  // Dispatching the SAction to store to trigger reducer
  const DeleteUser = (id) => {
    dispatch(removeUsers({id}));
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
            <button type="button" onClick={() => DeleteUser(user.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default UserCard;

