import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { add } from '../store/cartSlice';
import { fetchProducts } from '../store/productSlice';


const Products = () => {
    // const [products, setProducts] = useState([]);
    const { data: products, status } = useSelector((state) => state.products)
    const dispatch = useDispatch();

    const handleAdd = (product) => {
        dispatch(add(product))
    }
    // useEffect(() => {
    //     const fetchProducts = async () => {
    //         const res = await fetch('https://fakestoreapi.com/products')
    //         const data = await res.json();
    //         console.log(data)
    //         setProducts(data)
    //     }
    //     fetchProducts()
    // }, [])
    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts())
        }
    }, [status, dispatch])
    if (status === 'loading') {
        return (
            <p>Loading.......</p>
        )
    }
    return (
        <>
            <div className='productsWrapper'>

                {products?.map(product => (
                    <div className='card' key={product.id}>
                        <img src={product.image}></img>
                        <h4>{product.title}</h4>
                        <h5>{product.price}</h5>
                        <button className='btn' onClick={() => handleAdd(product)}>Add to cart</button>

                    </div>
                ))}

            </div>
        </>
    )
}

export default Products
