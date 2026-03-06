import { BrowserRouter, Routes, Route } from "react-router-dom"

import ProtectedRoute from "./components/ProtectedRoute"

import Register from "./Pages/Register"
import Login from "./Pages/Login"
import Dashboard from "./Pages/Dashboard"
import Products from "./Pages/Products"
import Cart from "./Pages/Cart"
import Profile from "./Pages/Profile"

function App(){

  return(

    <BrowserRouter>

      <Routes>

        {/* Default Page */}
        <Route path="/" element={<Register/>} />

        {/* Login Page */}
        <Route path="/login" element={<Login/>} />

        {/* Protected Pages */}

        <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>
        }
        />

        <Route
        path="/products"
        element={
          <ProtectedRoute>
            <Products/>
          </ProtectedRoute>
        }
        />

        <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart/>
          </ProtectedRoute>
        }
        />

        <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile/>
          </ProtectedRoute>
        }
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App
