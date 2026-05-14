import { useState, useEffect } from 'react'
import axios from 'axios'

function UserList() {
  const [listOfUser, setListOfUser] = useState([])

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => setListOfUser(res.data))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div className="user-grid">
      {listOfUser.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
          <p><strong>City:</strong> {user.address.city}</p>
        </div>
      ))}
    </div>
  )
}

export default UserList
