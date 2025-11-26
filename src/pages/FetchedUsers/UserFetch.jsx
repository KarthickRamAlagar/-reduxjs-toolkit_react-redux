import React, { useEffect } from "react";
import "./UserFetch.css";
import { useSelector,useDispatch } from "react-redux";
import { fetchUsers } from "../../slices/userFetchSlice";

const UserFetch = () => {
  const { users, status, error } = useSelector((state) => state.userFetchInfo);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(fetchUsers())
  },[dispatch])


  if (status === "loading") return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;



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
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Contact:</strong> {user.phone}
            </p>
            <p>
              <strong>Address:</strong>{" "}
              {`${user.address.street}, ${user.address.city}`}
            </p>
            <p>
              <strong>Zip Code:</strong> {user.address.zipcode}
            </p>
            <p>
              <strong>WebSite:</strong> {user.website}
            </p>
            <p>
              <strong>Locations:</strong>
              {`latitude:${user.address.geo.lat},  longitude:${user.address.geo.lng}`}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default UserFetch;


// API RESPONSE

//  {
//     "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz",
//     "address": {
//       "street": "Kulas Light",
//       "suite": "Apt. 556",
//       "city": "Gwenborough",
//       "zipcode": "92998-3874",
//       "geo": {
//         "lat": "-37.3159",
//         "lng": "81.1496"
//       }
//     },
//     "phone": "1-770-736-8031 x56442",
//     "website": "hildegard.org",
//     "company": {
//       "name": "Romaguera-Crona",
//       "catchPhrase": "Multi-layered client-server neural-net",
//       "bs": "harness real-time e-markets"
//     }
//   },