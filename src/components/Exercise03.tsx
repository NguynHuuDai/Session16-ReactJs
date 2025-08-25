import React, { Component } from "react";

interface State {
  colors: { name: string; value: string }[];
  selectedColor: string;
}

class Exercise03 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      colors: [
        { name: "primary", value: "#007bff" },
        { name: "secondary", value: "#6c757d" },
        { name: "success", value: "#28a745" },
        { name: "warning", value: "#ffc107" },
        { name: "danger", value: "#dc3545" },
        { name: "info", value: "#17a2b8" },
        { name: "light", value: "#f8f9fa" },
        { name: "dark", value: "#343a40" },
      ],
      selectedColor: "#ffffff",
    };
  }

  handleColorClick = (colorValue: string) => {
    this.setState({ selectedColor: colorValue });
  };

  render() {
    return (
      <div
        style={{
          backgroundColor: this.state.selectedColor,
          minHeight: "100vh",
          padding: "20px",
          transition: "background-color 0.3s ease",
        }}
      >
        {this.state.colors.map((color, index) => (
          <button
            key={index}
            style={{
              margin: "8px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              color: color.name === "light" ? "black" : "white",
              backgroundColor: color.value,
              cursor: "pointer",
            }}
            onClick={() => this.handleColorClick(color.value)}
          >
            {color.name}
          </button>
        ))}
      </div>
    );
  }
}

export default Exercise03;
