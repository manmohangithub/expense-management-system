import { useState } from 'react';
import API from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [form,setForm]=useState({});
  const navigate = useNavigate();

  const login=async()=>{
    const res=await API.post('/token/',form);
    localStorage.setItem('token',res.data.access);
    navigate('/dashboard');
  };

  return(
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Login</h2>
        <input className="border p-2 w-full mb-2" placeholder="Username"
          onChange={e=>setForm({...form,username:e.target.value})}/>
        <input className="border p-2 w-full mb-2" type="password"
          onChange={e=>setForm({...form,password:e.target.value})}/>
        <button className="bg-indigo-500 text-white w-full p-2" onClick={login}>Login</button>
        <p className="mt-2 text-sm">No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
