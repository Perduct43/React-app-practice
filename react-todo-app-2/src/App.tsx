import { useState } from "react";
import "./App.css";

const App = () => {
  const [todoList, setTodoList] = useState([""]);
    console.log(todoList);

  const [input, setInput] = useState("");

  const [inputErr, setInputErr] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setTodoList([...todoList, input]);
  };
  return (
    <>
      <form onSubmit={handleSave}>
        <div className="container">
          <h1>Simple To-Do List</h1>
          <div>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add new task..."
              className="input-task"
              type="text"
            />
            <button type="submit" className="add-button">
              Add
            </button>
          </div>
        </div>
      </form>
      <ul className="list">
        {todoList.map((todo) => (
          <div className="list-container">
            <li>{todo}</li>
            <button className="delete">x</button>
          </div>
        ))}
      </ul>
    </>
  );
};

export default App;
