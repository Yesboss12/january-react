import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

export const ProductDetails = () => {
    const { id } = useParams();   
    const [product, setProduct] = useState(null); 

    useEffect(() => {   
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data))
    }, [id]);

    if (!product) {
        return <h2>Loading product details...</h2>;
    } 

    return (
        <div className='product-details'>
            <h2>Product Details</h2>
            <h3>{product.title}</h3>
            <p>Price: ₦ {product.price}</p>
        </div>
    )
}

