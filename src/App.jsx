import { useState } from 'react'
import './App.css'

function App() {

  const [item, setItem] = useState("");
  const [list, setList] = useState([]);

  const handleInput = (e) => {
    setItem(e.target.value);
  };

  const handleAdd = () => {
    const tempItem = item.trim();

    if (tempItem === "") return;

    setList([...list, tempItem]);

    setItem("");
  }

  const handleDelete = (targetIndex) => {
    setList(list.filter((todo, index) => index !== targetIndex));
  }


  return (
    <>
      <h1>Todo List</h1>
      <input type="text" value={item} onChange={handleInput} placeholder='Add your task here!' />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {list.map((todo, index) => (
          <li key={index}>{todo} <button className='delete-button' onClick={() => handleDelete(index)}>x</button></li>
        ))}
      </ul>
    </>
  );
};

export default App
