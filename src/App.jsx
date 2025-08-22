// import React, { useState } from 'react';
// import "./App.css";
// import TodoInput from './components/TodoInput';
// import TodoList from './components/todolist.jsx';

// function App() {
//   const [listTodo, setListTodo] = useState([]);

//   const addList = (inputText) => {
//     if (inputText.trim() !== '') setListTodo([...listTodo, inputText]);
//   };

//   const deleteListItem = (key) => {
//     const newListTodo = [...listTodo];
//     newListTodo.splice(key, 1);
//     setListTodo(newListTodo);
//   };

//   return (
//     <div className="main-container">
//       <div className="center-container">
//         <TodoInput addList={addList} />
//         <h1 className="app-heading">TODO</h1>
//         <hr />
//         <ul>
//           {listTodo.map((listItem, i) => (
//             <TodoList key={i} index={i} item={listItem} deleteItem={deleteListItem} />
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useState } from 'react';
import "./App.css";
import todoinput from './components/TodoInput';
import todolist from './components/TodoList';

function App() {
  const [listTodo, setListTodo] = useState([]);

  const addList = (inputText) => {
    if (inputText.trim() !== '') setListTodo([...listTodo, inputText]);
  };

  const deleteListItem = (key) => {
    const newListTodo = [...listTodo];
    newListTodo.splice(key, 1);
    setListTodo(newListTodo);
  };

  return (
    <div className="main-container">
      <div className="center-container">
        <TodoInput addList={addList} />
        <h1 className="app-heading">TODO</h1>
        <hr />
        <ul>
          {listTodo.map((listItem, i) => (
            <TodoList key={i} index={i} item={listItem} deleteItem={deleteListItem} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;