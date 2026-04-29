 import { Component } from "react";

export default class Hobbies extends Component {
  render() {
    const hobbies = [
        "cooking",
        "traveling",
        "hiking",
        "painting",
        "gardening",
        "writing",
        "dancing",
        "photography",
        "swimming",
        "reading"
    ];
  
    return (
      <div className="hobbies">
        <h2>Hobbies</h2>
        <ul>
          {hobbies.map((hobby, index) => (
            <li 
            key={index}
            style={{
                color:index<3 ? "purple" : "blue",
                fontWeight:index<3 ? "bold" : "normal"
            }}
            >
                {hobby}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}