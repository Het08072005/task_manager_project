import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'


export default function App(){
return (
<div className="min-h-screen">
<Navbar />
<div className="container mx-auto p-4">
<Routes>
<Route path="/" element={<Navigate to="/dashboard" replace />} />
<Route path="/register" element={<Register/>} />
<Route path="/login" element={<Login/>} />
<Route path="/dashboard" element={<Dashboard/>} />
</Routes>
</div>
</div>
)
}