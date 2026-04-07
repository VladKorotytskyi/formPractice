import React from "react";
import "./ToDoListStyle.css";

export class RenderFn extends React.Component {
  render() {
    const { data, deleteTodo, onToggle } = this.props;

    return (
      <div className="todo-container">
        <p className="todo-stats">Всього завдань: {data.length}</p>
        <p className="todo-stats">
          Виконано: {data.filter((comp) => comp.completed).length}
        </p>

        <ul className="todo-list">
          {data.map((obj) => {
            return (
              <li key={obj.id} className="todo-item">
                <div className="todo-content">
                  <input
                    className="todo-checkbox"
                    type="checkbox"
                    checked={obj.completed}
                    onChange={() => onToggle(obj.id)}
                  />
                  <p className={`todo-text ${obj.completed ? "completed" : ""}`}>
                    {obj.text}
                  </p>
                </div>
                <button
                  className="delete-btn"
                  type="button"
                  onClick={() => deleteTodo(obj.id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
}