import React, { Component } from "react";

interface State {
  subjects: string[];
}

class SubjectList extends Component<object, State> {
  state: State = {
    subjects: ["Toán", "Văn", "Anh", "Hóa", "Sinh"],
  };

  render() {
    return (
      <div style={{width: "500px", textAlign: "center", backgroundColor: "black", color:"while"}}>
        <h1 >Danh sách môn học</h1>
        {this.state.subjects.map((subject, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "lightblue",
              borderRadius: "10px",
              padding: "15px",
              fontSize: "20px",
              fontWeight: "bold",
              color: "darkblue",
              textAlign: "center",
              marginBottom: "10px",
            }}
          >
            {subject}
          </div>
        ))}
      </div>
    );
  }
}

export default SubjectList;
