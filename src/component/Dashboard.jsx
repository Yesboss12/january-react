import React from 'react'
import { Link } from 'react-router'


function Dashboard ()  {
  return (
    <div className='dash'>
        <h3>Dashboard</h3>
        <ul>
            <li><Link to={"/settings"}>Settings</Link></li>
            <li><Link to={"/profiles"}>Profiles</Link></li>
            <li><Link to={"/support"}>Support</Link></li>
            <li><Link to={"/privacy"}>Privacy</Link></li>
        </ul>
    </div>
  )
}

export default Dashboard
