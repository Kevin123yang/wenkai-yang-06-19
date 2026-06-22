import { useState } from "react";
import styles from "./LoginForm.module.css";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export function LoginForm({onSuccess}: {onSuccess: () => void;}) {
  // 🔴 Todo: implement login logic.
  // 1. handle the form submission and validation logic. 
  //    - username: admin, alice, bob, carol, or dave
  //    - password: 123
  // 2. call the login API and handle the response. api: http://localhost:4000/api/users/login
  // 3. display error message if login fails.
  // 4. on successful login, update the auth context with user information and close the dropdown.

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const {login} = useAuth()
  const handleSubmit = async(e:any) => {
    e.preventDefault()
    setError(null)
    try{

      const res = await axios.post(`http://localhost:4000/api/users/login`, {username})
      login(res.data.data)
      onSuccess()
      if(res.status !== 200){
        throw new Error("Wrong username or password")
      }
    }catch(e){
      setError("Wrong username or password")
    }

  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>Username</label>
          <input type="text" value={username} onChange={(e)=> setUsername(e.target.value)}className={styles.input} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input type="password" className={styles.input} value={password} onChange={(e)=> setPassword(e.target.value)}/>
        </div>
        {error && <div className={styles.error}>Wrong username or password</div>}
        <button type="submit" className={styles.submit} >
          Login
        </button>
      </form>
      <div className={styles.hint}>
        <p>Try: admin, alice, bob, carol, or dave</p>
        <p>Password: 123</p>
      </div>
    </>
  );
}
