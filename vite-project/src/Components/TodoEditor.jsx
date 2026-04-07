import React from "react";
import "./ToDoListStyle.css";

export class ToDoEditorFn extends React.Component {
  state = {
    textValue: "",
  };

  handleSumbit = (ev) => {
    ev.preventDefault();
    const value = ev.currentTarget.elements.create.value;
    this.props.props(value);
  };

  render() {
    return (
      <form className="todo-form" onSubmit={this.handleSumbit}>
        <label className="todo-form-label">
          <textarea className="todo-textarea" name="create"></textarea>
          <button className="todo-create-btn" type="submit">Create</button>
        </label>
      </form>
    );
  }
}