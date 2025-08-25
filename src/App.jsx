import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import LoginForm from './pages/LoginForm'
import ProtectedRoute from './components/ProtectedRoute';
import Products from './components/Products'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/login" element={<LoginForm />} />
        <Route path='/' element={
          < ProtectedRoute >
            <Home />
          </ProtectedRoute>
        }></Route>
        {/* <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        /> */}

        <Route path='/cart' element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }>
        </Route>
      </Routes>
    </BrowserRouter >
  )
}
export default App;