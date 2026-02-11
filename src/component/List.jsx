import React, { useState } from 'react'

const List = () => {
    const [items, setItems] = useState ([
        "Fruits", 
        "Books", 
        "Cars", 
        "Phones", 
        "Utensils", 
        "Food"
    ]);

    const [newItem, setNewItem] = useState('');
    const addItem = () => {
      if (newItem.trim() === '') return;

      setItems (prevItems => [...prevItems, newItem.trim()]);
      setNewItem('');
    }


  return (
    <div className='head'>
      <h2>Items List</h2>
      <p className='tot'>Total Items: {items.length}</p>

        {items.length > 6 && (
        <p className="alert">You have more than 6 items in the list.</p>
      )}

      <input type="text" value={newItem} onChange={event => setNewItem(event.target.value)} placeholder='Enter Another Item'/>
      <button className='button' onClick={addItem}>Add Item</button>

      <ul>
        {items.map((item, index) => (
            <li className='lis' key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default List
