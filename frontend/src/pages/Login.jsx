import React, { useState } from 'react'
import API from '../api/axios'
import { useNavigate } from 'react-router-dom'


export default function Login(){
const [form, setForm] = useState({ email: '', password: '' })
const [err, setErr] = useState('')
const navigate = useNavigate()


const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })


const onSubmit = async e => {
e.preventDefault()
try {
const res = await API.post('/auth/login', form)
localStorage.setItem('token', res.data.token)
localStorage.setItem('user', JSON.stringify(res.data.user))
navigate('/dashboard')
} catch (error) {
setErr(error.response?.data?.errors?.[0]?.msg || 'Login failed')
}
}


return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl mb-4">Login</h2>
{err && <div className="bg-red-100 p-2 mb-2">{err}</div>}
<form onSubmit={onSubmit} className="space-y-3">
<input name="email" value={form.email} onChange={onChange} placeholder="Email" className="w-full p-2 border rounded" />
<input name="password" type="password" value={form.password} onChange={onChange} placeholder="Password" className="w-full p-2 border rounded" />
<button className="w-full py-2 bg-blue-600 text-white rounded">Login</button>
</form>
</div>
)
}