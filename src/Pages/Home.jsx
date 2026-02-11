import React from 'react'
import Navbar from '../component/Navbar'
import { Timer } from '../component/Timer'
import { Product } from '../component/Product'

export const Home = () => {
  return (
    <div>
        <h1>This is the Home Page</h1>
        <Timer />
        <Product />
    </div>
  )
}


