import React, { useState } from 'react'
import { UserForm } from './component/UserForm';
import UserList from './component/UserList';


export const AppTwo = () => {
    const [userList, setUserList] = useState([{id:1, name: "John"}]);
    const addUsers = (names) => {
        // console.log('wtt'); 
        
        setUserList(prevUser => [...prevUser, {id:
            userList.length +1, name: names
        }]);
        // console.log(userList);   
    }
    const deleteUser = (id) => {
    setUserList(userList.filter(user => user.id !== id));
    };

  const updateUser = (id, newName) => {
    setUserList(prevUsers =>prevUsers.map(user =>user.id === id? {...user,
              name: newName,
              updatedAt: new Date().toLocaleTimeString()
            }: user
      )
    )
  }
  return (
    <div className='app-container'>
        <h2>Total Users: {userList.length}</h2>
        <UserForm addUsers= {addUsers} />
        <UserList users={userList} deleteUser={deleteUser} updateUser={updateUser}  />
        
    </div>
  )
}

