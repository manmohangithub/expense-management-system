import { useEffect, useState } from 'react';
import API from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function Dashboard(){
  const [expenses,setExpenses]=useState([]);
  const [title,setTitle]=useState('');

  const fetchExpenses=async()=>{
    const res=await API.get('/expenses/');
    setExpenses(res.data);
  };

  useEffect(()=>{fetchExpenses();},[]);

  const addExpense=async()=>{
    await API.post('/expenses/',{title,amount:100,date:'2026-04-01'});
    setTitle('');
    fetchExpenses();
  };

  const deleteExpense=async(id)=>{
    await API.delete(`/expenses/${id}/`);
    fetchExpenses();
  };

  return(
    <div className="p-6">
      <h1 className="text-2xl mb-4">Dashboard</h1>

      <div className="flex gap-2 mb-4">
        <input className="border p-2 flex-1" value={title}
          onChange={e=>setTitle(e.target.value)} placeholder="New Expense"/>
        <button className="bg-green-500 text-white px-4" onClick={addExpense}>Add</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {expenses.map(e=>(
          <div key={e.id} className="bg-white p-4 shadow rounded flex justify-between">
            <span>{e.title}</span>
            <button onClick={()=>deleteExpense(e.id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <BarChart width={400} height={300} data={expenses}>
          <XAxis dataKey="title" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#4f46e5" />
        </BarChart>
      </div>
    </div>
  );
}
