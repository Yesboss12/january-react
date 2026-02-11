import React, { useState } from 'react'

function UserList({ users, deleteUser, updateUser }) {
  const [editingId, setEditingId] = useState('')
  const [editedName, setEditedName] = useState('')

  const startEdit = (user) => {
    setEditingId(user.id)
    setEditedName(user.name)
  }

  const saveEdit = (id) => {
    if (!editedName) return
    updateUser(id, editedName)
    setEditingId('')
  }

  return (
    <div>
      <ul className='user-list'>
        {users?.map((user, index) => (
          <li
            key={user.id}
            style={{ display: 'block' }}
          >
            {editingId === user.id ? (
              <>
                <input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                />
                <button onClick={() => saveEdit(user.id)}>Save</button>
              </>
            ) : (
              <>
                {index + 1}. {user.name}
                <button className='butn' onClick={() => startEdit(user)}>Edit</button>
              </>
            )}

            <button
              className='butn'
              onClick={() => deleteUser(user.id)}
            >
              Delete
            </button>

            {user.updatedAt && (
              <small style={{ display: 'block', color: 'gray' }}>
                Updated at: {user.updatedAt}
              </small>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserList

