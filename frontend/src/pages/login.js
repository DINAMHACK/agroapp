import {useState} from 'react'; import API, { setAuth } from '../services/api'; import { useRouter } from 'next/router';
export default function Login(){ const [username,setUsername]=useState('admin'); const [password,setPassword]=useState('admin'); const router = useRouter();
  const submit = async (e)=>{ e.preventDefault(); try{ const r = await API.post('/auth/login',{username,password}); const token = r.data.token; localStorage.setItem('token', token); setAuth(token); router.push('/'); }catch(e){ alert('login failed'); } };
  return (<div className='container'><h2>Login</h2><form onSubmit={submit} className='card'><label>Username</label><br/><input value={username} onChange={e=>setUsername(e.target.value)} /><br/><label>Password</label><br/><input value={password} onChange={e=>setPassword(e.target.value)} type='password' /><br/><br/><button type='submit'>Login</button></form></div>)
}
