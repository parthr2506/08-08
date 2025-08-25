import React from 'react'
import { useSelector } from 'react-redux'
import { remove } from '../store/cartSlice'
import { useDispatch } from 'react-redux'

const Cart = () => {
    const products = useSelector((state) => state.cart)
    const dispatch = useDispatch()
    const handleRemove = (itemid) => {
        dispatch(remove(itemid))
    }
    return (
        <>
            <h2>Cart</h2>
            <div className='cartWrapper'>
                {products.map((product) => (
                    <div className='cartCard' key={product.itemid}>
                        <img src={product.image}></img>
                        <h5>{product.title}</h5>
                        <h5>{product.price}</h5>
                        <button className='btn' onClick={() => handleRemove(product.itemid)}>Remove</button>
                    </div>))
                }
            </div>
        </>

    )
}

export default Cart
