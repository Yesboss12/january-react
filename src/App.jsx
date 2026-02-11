import { Route, Routes } from "react-router"
import Button from "./component/Button"
import List from "./component/List"
import Navbar from "./component/Navbar"
import { Profile } from "./component/Profile"
import { Home } from "./Pages/Home"
import { About } from "./Pages/About"
import { Contact } from "./Pages/Contact"
import { Faq } from "./Pages/Faq"
import { Settings } from "./Pages/Settings"
import { Privacy } from "./Pages/Privacy"
import { Support } from "./Pages/Support"
import { Profiles } from "./Pages/Profiles"
import { User } from "./Pages/User"
import { Login } from "./Pages/Login"
import Dashboard from "./component/Dashboard"
import Weather from "./component/Weather"
import { ProductDetails } from "./Pages/ProductDetails"


function App() {
  // const btn = {
  //   color: "red",
  //   backgroundColor: "yellow",
  // }
  return (

    <>
      <Weather />
      <Navbar />
      <Dashboard />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/profiles" element={<Profiles/>}/>
        <Route path="/support" element={<Support/>}/>
        <Route path="/privacy" element={<Privacy/>}/>
        <Route path="/user/:id" element={<User />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<h1>Page not found</h1>} />
        <Route path="/product/:id" element={<ProductDetails/>} />
      </Routes>

      {/* <div>
        <h1>Hello world</h1>
        <Button text={'Log In'} colorVariable={'yellow'}/>
        <button style={btn}>hello world</button><br />
        <button style={{
          color:"yellow",
          backgroundColor: "blue"
        }}>Inline css</button>
        <Profile />
        <List />
      </div> */}
      
    </>
  )
}



export default App

