import Login from './login'
import Profile from './Profile'
import UserContextprovider from './UserContextProvider'
import './App.css'

function App() {

  return (
    <UserContextprovider>
      <h1>react with kawa </h1>
      <Login></Login>
      <Profile></Profile>
    </UserContextprovider>
  )
}

export default App
