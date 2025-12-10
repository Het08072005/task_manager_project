import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function Navbar(){
const navigate = useNavigate();
const token = localStorage.getItem('token');
const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;


const logout = () => {
localStorage.removeItem('token');
localStorage.removeItem('user');
navigate('/login');
}


return (
<nav className="bg-white shadow">
<div className="container mx-auto p-4 flex justify-between items-center">
<Link to="/dashboard" className="font-bold text-xl">TaskManager</Link>
<div className="flex items-center gap-4">
{token ? (
<>
<span className="text-sm">{user?.name}</span>
<button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
</>
) : (
<>
<Link to="/login" className="px-3 py-1 bg-blue-500 text-white rounded">Login</Link>
<Link to="/register" className="px-3 py-1 border rounded">Sign up</Link>
</>
)}
</div>
</div>
</nav>
)
}