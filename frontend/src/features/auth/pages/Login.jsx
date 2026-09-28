import '../styles/Login.scss'
import FormComponent from '../components/FormComponent'
import '../../shared/styles/button.scss';
import {useAuth} from '../hooks/useAuth'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {Link} from 'react-router';
import Navbar from '../../shared/components/Navbar';

const Login = () => {
  
  const {handleLogin} = useAuth();
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("");
  const usenavigate = useNavigate();


  async function handleSubmit(e){
      e.preventDefault();
      setError("")
      try {
        await handleLogin({email,password})
        usenavigate('/app')
      } catch (err) {
        setError(
          err.response?.data?.Message ||
            err.response?.data?.message ||
            (err.response ? "Something went wrong, please try again" : "Cannot reach the server, please try again")
        );
      }
  }

  return (
    <div>
       <Navbar />
       <main className="login-page">
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                    <FormComponent 
                       label="Email" 
                       value = {email}
                       onChange = {(e)=> setEmail(e.target.value)}
                       type="email"
                       name="email"
                       placeholder="Enter your email"
                    />
                    <FormComponent 
                       label="Password" 
                       value = {password}
                       onChange = {(e)=> setPassword(e.target.value)}
                       type="password"
                       name="password"
                       placeholder="Enter your password"
                    />
                {error && <p className="auth-error" style={{color:"#ff5c5c", margin:"0 0 12px"}}>{error}</p>}
                <button>Login</button>
                <p className="auth-switch">
                    Don't have an account? <Link style={{color:"red"}} to="/register">Register</Link>
                </p>
            </form>
        </div>
       </main>
    </div>
  )
}

export default Login
