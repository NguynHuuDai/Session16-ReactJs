import React, { Component } from "react";

interface State {
  isDark: boolean;
}

export default class Exercise06 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDark: false,
    };
  }

  toggleDark = () => {
    this.setState((prevState) => ({
      isDark: !prevState.isDark,
    }));
  };

  render() {
    const { isDark } = this.state;

    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          minHeight: "100vh",
          backgroundColor: isDark ? "#333" : "#fff",
          color: isDark ? "#fff" : "#000",
        }}
      >
        <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>
        <button
          onClick={this.toggleDark}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: isDark ? "#555" : "#ddd",
            color: isDark ? "#fff" : "#000",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Toggle Mode
        </button>
      </div>
    );
  }
}
