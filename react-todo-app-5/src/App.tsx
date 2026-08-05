import { useState } from "react";
import "./App.css";

const App = () => {
  const [todoList, setTodoList] = useState(["Eat poop"]);
  console.log(todoList);
  const [todoInput, setTodoinput] = useState("");
  const [err, setErr] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    if (!todoInput) {
      setErr("You must enter an task");
      return;
    }
    setTodoList([...todoList, todoInput]);
    setTodoinput("")
  };

  const handleDelete = (index) => {
    setTodoList(todoList.filter((todo, idx) => idx !== index));
  };

  const handleInputChange = (e) => {
    setTodoinput(e.target.value);
    if (todoInput) {
      setErr("");
    }
  };
  return (
    <>
      <form onSubmit={handleSave}>
        <div>
          <h1>Crud To-do App</h1>
          <div>
            <input value={todoInput} onChange={handleInputChange} type="text" />
            <button type="submit">Add</button>
            <p className="errmess">{err}</p>
          </div>
        </div>
      </form>
      <ul>
        {todoList.map((todo, index) => (
          <div className="list-container">
            <li>{todo}</li>
            <button onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </ul>
    </>
  );
};

export default App;

// crud
