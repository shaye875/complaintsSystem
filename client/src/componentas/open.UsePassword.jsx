import React, { useState } from 'react'
import { Link } from 'react-router'

function OpenUsePasswrd() {
    const [password, setPassword] = useState("")
    const [bool, setBoll] = useState("")
    async function fetchOpen() {
      const res = await fetch("http://localhost:3000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "password": password
        })
      })
      const { token } = await res.json()
      if (token) {
        localStorage.setItem("token", token)
        return true
      }
      return false
    }
  return (
    <div className='allSubmit' id='usepassword'>
      <h2>כניסה לאזור אדמין</h2>
      <form action="" onSubmit={(e)=>{e.defaultPrevented()}}>
      <input type="password" id='input' className='font' value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <label htmlFor="input" className='font'> :סיסמה</label>
      </form>
      <Link onClick={async () => {
        console.log(await fetchOpen());

        if (await fetchOpen()) {
          setBoll("/list")
          console.log(bool);
        }else{
          setBoll("/passwrd")
        }
      }} to={bool} id='openButton' className='button'>התחברות</Link>
      {bool == "/passwrd" && <p id='woerng'>סיסמה שגויה נסה שוב</p>}
    </div>
  )
}

export default OpenUsePasswrd