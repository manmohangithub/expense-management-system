import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form,setForm]=useState({});
  const navigate = useNavigate();

  const register=async()=>{
    await API.post('/auth/register/',form);
    alert('Registered successfully');
    navigate('/');
  };

  return(
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Register</h2>
        <input className="border p-2 w-full mb-2" placeholder="Username"
          onChange={e=>setForm({...form,username:e.target.value})}/>
        <input className="border p-2 w-full mb-2" placeholder="Email"
          onChange={e=>setForm({...form,email:e.target.value})}/>
        <input className="border p-2 w-full mb-2" type="password"
          onChange={e=>setForm({...form,password:e.target.value})}/>
        <button className="bg-indigo-500 text-white w-full p-2" onClick={register}>Register</button>
      </div>
    </div>
  );
}
