import React ,{useContext} from 'react'
import UserContext from'./UserContext'


function Profile() {
    const {user}=useContext(UserContext)
    if (!user) return <div>plz login</div>
  return <div>welcome to you {user.username}</div>
}
export default Profile