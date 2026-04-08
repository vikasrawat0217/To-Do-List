import './App.css';
import { useState } from 'react';

function App() {

  let [todolist, setTodolist] = useState([]);

  let saveToDoList = (event) => {
    event.preventDefault();

    let toname = event.target.toname.value;

    if (toname.trim() === "") return;

    if (!todolist.some(v => v.name === toname)) {
      setTodolist([
        ...todolist,
        { id: Date.now(), name: toname, status: false }
      ]);
      event.target.reset();
    }
    else {
      alert("ToDo Name Already Exists");
    }
  };

  return (
    <div className="App">

      <h1>To-Do List</h1>

      <form onSubmit={saveToDoList}>
        <input type="text" name="toname" />
        <button>Save</button>
      </form>

      <div className="outerDiv">
        <ul>
          {todolist.map((item) => (
            <ToDoListItems
              key={item.id}
              item={item}
              todolist={todolist}
              setTodolist={setTodolist}
            />
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App;


function ToDoListItems({ item, todolist, setTodolist }) {

  let deleteRow = (e) => {
    e.stopPropagation();
    let finaldata = todolist.filter(v => v.id !== item.id);
    setTodolist(finaldata);
  };

  let checkStatus = () => {
    let updatedList = todolist.map(v =>
      v.id === item.id ? { ...v, status: !v.status } : v
    );
    setTodolist(updatedList);
  };

  return (
    <li
      className={item.status ? "completetodo" : ""}
      onClick={checkStatus}
    >
      {item.name}
      <span onClick={deleteRow}>&times;</span>
    </li>
  );
}