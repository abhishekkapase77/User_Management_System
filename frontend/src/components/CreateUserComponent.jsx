/*import React, { Component } from "react";
import UserService from "../services/UserService";
import { withNavigation } from "./withNavigation";

class CreateUserComponent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      id: this.props.params.id,
      firstName: "",
      lastName: "",
      emailId: "",
    };
  }

  componentDidMount() {
    if (this.state.id !== "_add") {
      UserService.getUserById(this.state.id).then((res) => {
        const user = res.data;
        this.setState({
          firstName: user.firstName,
          lastName: user.lastName,
          emailId: user.emailId,
        });
      });
    }
  }

  saveOrUpdateUser = (e) => {
    e.preventDefault();
    let user = {
      firstName: this.state.firstName,
      lastName: this.state.lastName,
      emailId: this.state.emailId,
    };

    if (this.state.id === "_add") {
      UserService.createUser(user).then(() =>
        this.props.navigate("/users")
      );
    } else {
      UserService.updateUser(user, this.state.id).then(() =>
        this.props.navigate("/users")
      );
    }
  };

  cancel = () => this.props.navigate("/users");

  render() {
    return (
      <div className="max-w-md mx-auto bg-white shadow-md rounded p-6">
        <h3 className="text-xl font-bold mb-4 text-center">
          {this.state.id === "_add" ? "Add User" : "Update User"}
        </h3>
        <form>
          <div className="mb-4">
            <label className="block mb-1">First Name</label>
            <input
              type="text"
              value={this.state.firstName}
              onChange={(e) => this.setState({ firstName: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Last Name</label>
            <input
              type="text"
              value={this.state.lastName}
              onChange={(e) => this.setState({ lastName: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Email</label>
            <input
              type="email"
              value={this.state.emailId}
              onChange={(e) => this.setState({ emailId: e.target.value })}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div className="flex justify-between">
            <button
              onClick={this.saveOrUpdateUser}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Save
            </button>
            <button
              onClick={this.cancel}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }
}

export default withNavigation(CreateUserComponent);*/

import React, { Component } from "react";
import UserService from "../services/UserService";
import { withNavigation } from "./withNavigation";

class CreateUserComponent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      id: this.props.params.id,
      firstName: "",
      lastName: "",
      emailId: "",
      error: "",
    };
  }

  componentDidMount() {
    if (this.state.id !== "_add") {
      UserService.getUserById(this.state.id).then((res) => {
        const user = res.data;
        this.setState({
          firstName: user.firstName,
          lastName: user.lastName,
          emailId: user.emailId,
        });
      });
    }
  }

  saveOrUpdateUser = (e) => {
    e.preventDefault();
    const { firstName, lastName, emailId, id } = this.state;

    // Only mandatory fields when adding new user
    if (id === "_add" && (!firstName || !lastName || !emailId)) {
      this.setState({ error: "All fields are mandatory!" });
      return;
    }

    let user = { firstName, lastName, emailId };

    if (id === "_add") {
      UserService.createUser(user).then(() =>
        this.props.navigate("/users")
      );
    } else {
      UserService.updateUser(user, id).then(() =>
        this.props.navigate("/users")
      );
    }
  };

  cancel = () => this.props.navigate("/users");

  render() {
    return (
      <div className="max-w-md mx-auto bg-white shadow-md rounded p-6 mt-10">
        <h3 className="text-xl font-bold mb-4 text-center">
          {this.state.id === "_add" ? "Add User" : "Update User"}
        </h3>

        {this.state.error && (
          <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">
            {this.state.error}
          </div>
        )}

        <form>
          <div className="mb-4">
            <label className="block mb-1">First Name {this.state.id === "_add" && "*"}</label>
            <input
              type="text"
              value={this.state.firstName}
              onChange={(e) => this.setState({ firstName: e.target.value })}
              className="w-full border px-3 py-2 rounded"
              required={this.state.id === "_add"}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Last Name {this.state.id === "_add" && "*"}</label>
            <input
              type="text"
              value={this.state.lastName}
              onChange={(e) => this.setState({ lastName: e.target.value })}
              className="w-full border px-3 py-2 rounded"
              required={this.state.id === "_add"}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Email {this.state.id === "_add" && "*"}</label>
            <input
              type="email"
              value={this.state.emailId}
              onChange={(e) => this.setState({ emailId: e.target.value })}
              className="w-full border px-3 py-2 rounded"
              required={this.state.id === "_add"}
            />
          </div>

          <div className="flex justify-between">
            <button
              onClick={this.saveOrUpdateUser}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Save
            </button>
            <button
              onClick={this.cancel}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }
}

export default withNavigation(CreateUserComponent);
