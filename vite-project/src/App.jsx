import React from "react";
import "./App.css";
import { RenderFn } from "./Components/TodoList";
import { ToDoEditorFn } from "./Components/TodoEditor";

class App extends React.Component {
  state = {
    todos: [],
    filter: "",
  };

  componentDidMount() {
    const todos = localStorage.getItem('todos');
    if (todos) {
      const parsedTodos = JSON.parse(todos);
      this.setState({ todos: parsedTodos });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.todos !== this.state.todos) {
      window.localStorage.setItem('todos', JSON.stringify(this.state.todos));
    }
  }

  addTodo = (message) => {
    const newTodo = { id: Date.now().toString(), text: message, completed: false };
    this.setState((prevState) => ({
      todos: [...prevState.todos, newTodo],
    }));
  };
  // this.setState(prevState => {
	// 		return {
	// 			todos: [newTodo, ...prevState.todos],
	// 		}
	// 	})

  handleDelete = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => todo.id !== id),
    }));
  };

  toggleCompleted = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  };

  render() {
    return (
      <div className="container">
        <ToDoEditorFn props={this.addTodo} />
        <RenderFn 
          data={this.state.todos} 
          deleteTodo={this.handleDelete} 
          onToggle={this.toggleCompleted} 
        />
      </div>
    );
  }
}

export default App;