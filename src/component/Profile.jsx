import React, { useState } from 'react'
import { ArrayList } from './ArrayList';
import Button from './Button';
import {ButtonIncrement} from './ButtonIncrement';

export const Profile = () => {
    // let count = 10
    const [counter, setCounter] = useState(10)
    const [profile, setProfile] = useState({
        name: "Iyanu",
        age: 18
    });

    const [arr, setArr] = useState(["favour", "lola", "ayo", "bolu", "dayo", "dunsin"])
    
    const decrement = () => {
        if (counter > 0) {
             setCounter(counter -1)
        }
       
    }

    const increment = () => {
        setCounter(counter + 1)
        console.log(counter);

        // counter + 1
        // console.log(counter++);
        
        
    }


  return (
    <div>
        <p>name:{profile.name}</p>
        <p>age:{profile.age + 2}</p>
        <div>
            <p>Count: {counter}</p>
            {/* <button className='button' onClick={decrement}>-</button> */}
            {/* <button className='button' onClick={increment}>+</button> */}

            <ButtonIncrement props={increment} />
        </div>
        <ArrayList arrList={arr}/>
    </div>
  )
}


