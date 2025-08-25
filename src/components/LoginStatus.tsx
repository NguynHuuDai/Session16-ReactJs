import React, { Component } from "react";

interface State {
  isLoggedIn: boolean;
}

class LoginStatus extends Component<object, State> {
  state: State = {
    isLoggedIn: false,
  };


  toggleLogin = () => {
    this.setState((prevState) => ({ isLoggedIn: !prevState.isLoggedIn }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>
          {isLoggedIn ? "Xin chào, User!" : "Vui lòng đăng nhập để tiếp tục"}
        </h2>
        <button
          onClick={this.toggleLogin}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}

export default LoginStatus;
