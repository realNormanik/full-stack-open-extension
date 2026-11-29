import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import userService from "../services/users";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getAll().then(setUsers);
  }, []);

  return (
    <>
      <div className="page-head">
        <h2>Users</h2>
        <p className="page-lead">
          Everyone who has joined, and what they have published.
        </p>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">user</th>
              <th scope="col" className="cell-num">
                blogs created
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.username}>
                <td>
                  <Link to={`/users/${user.username}`}>{user.name}</Link>
                </td>
                <td className="cell-num">{user.blogs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Users;
