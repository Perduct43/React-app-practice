import { useState } from "react";
import "./App.css";

const App = () => {
  const [todoList, setTodoList] = useState([""]);
  console.log(todoList);
  const [todoInput, setTodoinput] = useState("");

  const handleInput = (e) => {
    e.preventDefault();
    setTodoList([...todoList, todoInput]);
  };

  const handleDelete = (index) => {
    setTodoList(todoList.filter((todo, idx)=>(idx !== index )))
  }
  return (
    <>
      <form onSubmit={handleInput}>
        <div>
          <h1>Crud To-do App</h1>
          <div>
            <input
              value={todoInput}
              onChange={(e) => setTodoinput(e.target.value)}
              type="text"
            />
            <button type="submit">Add</button>
          </div>
        </div>
      </form>
      <ul>
        {todoList.map((todo, index) => (
          <div className="list-container">
            <li>{todo}</li>
            <button onClick={(() => (handleDelete(index)))}>x</button>
          </div>
        ))}
      </ul>
    </>
  );
};

export default App;

// crud
