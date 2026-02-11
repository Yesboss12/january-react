import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'  

export const Product = () => {
    const [product, setProduct] = useState([]);
    const [isloading, setIsloading] = useState(true);
    const [count, setcount] = useState(1);  

    const navigate = useNavigate(); 

    const fetchProduct = async () => {
        const product = await axios.get("http://localhost:4000/product")
        const res = product.data.product
        console.log(res);
        setProduct(res)
        setIsloading(false)
        // fetch("https://fakestoreapi.com/products")
        // .then((res) => res.json())
        // .then((data) => {
        //     console.log(data);
        //     setProduct(data)
        //     setIsloading(false)
        // })

        
    }

    useEffect(() => {
        fetchProduct()
    }, [count])

  return (
    <div className='product-container'>
        {isloading && <button className="reload-btn" onClick={() => setcount(count + 1)}>Reload Product</button>}
        <h2>{isloading && 'Product is loading....'}</h2>

        <div className="product-list">
            {product ? product.map((product, i) => (
                <ul
                    key={i}
                    style={{ border: "thin solid black", margin: "10px", cursor: "pointer" }}
                    onClick={() => navigate(`/product/${product.id}`)} 
                >
                    <li>{product.title}</li>
                    <li>{product.description}</li>
                </ul>
            )) : <h2>Fail to fetch product</h2>} 
        </div>
    </div>
  )
}
