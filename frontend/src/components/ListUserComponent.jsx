import React, { Component } from "react";
import UserService from "../services/UserService";
import { withNavigation } from "./withNavigation";

class ListUserComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { users: [] };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {
    UserService.getUsers().then((res) => {
      this.setState({ users: res.data });
    });
  };

  addUser = () => this.props.navigate("/add-user/_add");
  editUser = (id) => this.props.navigate(`/add-user/${id}`);
  viewUser = (id) => this.props.navigate(`/view-user/${id}`);
  deleteUser = (id) => {
    UserService.deleteUser(id).then(() => this.fetchUsers());
  };

  render() {
    return (
      <div>
        <h2 className="text-2xl font-bold text-center mb-4">Users List</h2>
        <div className="mb-4">
          <button
            onClick={this.addUser}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add User
          </button>
        </div>
        <table className="table-auto w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">First Name</th>
              <th className="border px-4 py-2">Last Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map((user) => (
              <tr key={user.id}>
                <td className="border px-4 py-2">{user.firstName}</td>
                <td className="border px-4 py-2">{user.lastName}</td>
                <td className="border px-4 py-2">{user.emailId}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => this.editUser(user.id)}
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => this.viewUser(user.id)}
                    className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                  >
                    View
                  </button>
                  <button
                    onClick={() => this.deleteUser(user.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default withNavigation(ListUserComponent);
