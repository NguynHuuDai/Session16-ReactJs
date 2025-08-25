import React, { Component } from "react";

interface ClickCounterState {
  count: number;
}

class ClickCounter extends Component<object, ClickCounterState> {
  constructor(props: object) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2>Số lần click: {this.state.count}</h2>
        <button
          onClick={this.handleClick}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Click me
        </button>
      </div>
    );
  }
}

export default ClickCounter;
