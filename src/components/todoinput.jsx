// import React, { useState } from "react";

// function App() {
//   const [todos, setTodos] = useState([]);

//   const addTodo = (todo) => {
//     setTodos([...todos, { text: todo, completed: false }]);
//   };

//   const toggleTodo = (index) => {
//     const newTodos = [...todos];
//     newTodos[index].completed = !newTodos[index].completed;
//     setTodos(newTodos);
//   };

//   const removeTodo = (index) => {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   };

//   return (
//     <div className="App">
//       <h1>Todo List</h1>
//       <TodoInput addList={addTodo} />
//       <Todolist 
//         todos={todos} 
//         toggleTodo={toggleTodo} 
//         removeTodo={removeTodo} 
//       />
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";

function TodoInput({ addList }) {
  const [inputText, setInputText] = useState("");

  const handleAdd = () => {
    if (inputText.trim() !== "") {
      addList(inputText);
      setInputText("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        className="input-box-todo"
        placeholder="Enter your todo"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") handleAdd(); }}
      />
      <button className="add-btn" onClick={handleAdd}>+</button>
    </div>
  );
}

export default TodoInput;
