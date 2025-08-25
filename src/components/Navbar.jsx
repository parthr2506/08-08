import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'

const Navbar = () => {
    const item = useSelector((state) => state.cart)
    const isAuthenticate = useSelector((state) => state.auth.isAuthenticated)
    const dispatch = useDispatch()
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className='logo'>Redux Store</span>
            <div>
                <Link className="navLink" to='/'>Home</Link>
                <Link className="navLink" to='/cart'>Cart</Link>

                {isAuthenticate && (
                    <>
                        <span className='cartCount'>Cart Count:{item.length}  </span>
                        <button className='logoutbtn' onClick={() => dispatch(logout())}>Logout</button>
                    </>)}
            </div>
        </div>
    )
}

export default Navbar
