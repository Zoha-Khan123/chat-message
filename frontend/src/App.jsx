import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Signup , Login, Dashboard, ProtectedRoute , Home , NotFound, Profile } from "./screen";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={ <ProtectedRoute reverse={true}><Home /></ProtectedRoute> }/>
        <Route path="/signup" element={ <ProtectedRoute reverse={true}><Signup /></ProtectedRoute> }/>
        <Route path="/login" element={ <ProtectedRoute reverse={true}><Login /></ProtectedRoute> }/>
        <Route path="/dashboard" element={ <ProtectedRoute><Dashboard /></ProtectedRoute> }/>
        <Route path="/profile" element={ <ProtectedRoute><Profile /></ProtectedRoute> }/>
        <Route path="*" element={<NotFound />}/>
      </Routes>
      <ToastContainer position='top-center'/>
    </BrowserRouter>
    </div>
  )
}

export default App