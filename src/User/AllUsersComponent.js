import React, { useState } from "react";
import { users as usersData } from "./users";
import SingleUserComponent from "./User/SingleUserComponent";

function AllUsersComponent() {
  const [users, setUsers] = useState([]); 

  // Add all users
  const addAllUsers = () => {
    setUsers(usersData);
  };

  // Delete all users
  const deleteAllUsers = () => {
    setUsers([]);
  };

  // Delete a single user by id
  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  return (
    <div>
      <h2>User Management System</h2>

      {/* Button toggle logic */}
      {users.length === 0 ? (
        <button onClick={addAllUsers}>Add All Users</button>
      ) : (
        <button onClick={deleteAllUsers}>Delete All Users</button>
      )}

      {/* Render user table only if users exist */}
      {users.length > 0 && (
        <table border="1" style={{ marginTop: "20px", width: "80%" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <SingleUserComponent
                key={user.id}
                user={user}
                deleteUser={deleteUser}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsersComponent;
