import React, { Component } from "react";
import UserService from "../services/UserService";
import { withNavigation } from "./withNavigation";

class ViewUserComponent extends Component {
  constructor(props) {
    super(props);

    this.state = { id: this.props.params.id, user: {} };
  }

  componentDidMount() {
    UserService.getUserById(this.state.id).then((res) =>
      this.setState({ user: res.data })
    );
  }

  back = () => this.props.navigate("/users");

  render() {
    const { user } = this.state;
    return (
      <div className="max-w-md mx-auto bg-white shadow-md rounded p-6">
        <h3 className="text-xl font-bold mb-4 text-center">View User Details</h3>
        <div className="mb-2">
          <strong>First Name:</strong> {user.firstName}
        </div>
        <div className="mb-2">
          <strong>Last Name:</strong> {user.lastName}
        </div>
        <div className="mb-4">
          <strong>Email:</strong> {user.emailId}
        </div>
        <button
          onClick={this.back}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back
        </button>
      </div>
    );
  }
}

export default withNavigation(ViewUserComponent);
