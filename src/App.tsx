import NavBar from "./components/landing/NavBar"
import Landing from "./pages/Landing"
import SignUp from "./components/auth/SignUp"
import { Routes,Route } from "react-router-dom"
import Login from "./components/auth/Login"
import ProtectedRoute from "./components/middleware/ProtectedRoute"
import TaskPage from "./pages/TaskPage"
import PublicRoute from "./components/middleware/PublicRoute"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element = {<PublicRoute><Landing/></PublicRoute>}/>
        <Route path="/login" element = {<PublicRoute><Login/></PublicRoute>}/>
        <Route path="/signup" element = {<PublicRoute><SignUp/></PublicRoute>}/>
        <Route path="/tasks" element = {<ProtectedRoute><TaskPage/></ProtectedRoute>}/>
      </Routes>
    </>
  )
}

export default App