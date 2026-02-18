import React, { useState } from 'react'

function SubmitSubmit() {
  const [compilants, setComailants] = useState({
    category: "אוכל",
    message: ""
  })
  const [bool,setBool] = useState(false)
  async function fetchOpen() {
    const res = await fetch("http://localhost:3000/api/complaints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(compilants)
    })
    const result = await res.json()
    if(result["true"] ===  "the complaint add!"){
      return true
    }
  }
  return (
    <div id='allSubmit2'>
      <h1>שליחת תלונה אנונימית</h1>
      <div id='allinputs'>
        <div>
          <label className='lable' htmlFor="select">:תחום תלונה</label><br />
          <select name="select" id="select" value={compilants.category} onChange={(e)=>setComailants({...compilants,category:e.target.value})}>
            <option value="אוכל">אוכל</option>"אוכל","ציוד","פקודות","אחר"
            <option value="ציוד">ציוד</option>
            <option value="פקודות">פקודות</option>
            <option value="אחר">אחר</option>
          </select>
        </div>
        <div>
          <label className='lable' htmlFor="writhComplite">:תוכן התלונה</label><br />
          <input id='inputSubmit' type="text" value={compilants.message} onChange={(e)=>setComailants({...compilants,message:e.target.value})} placeholder='...כתוב את התלונה שלך' />
        </div>
        <div id='submit'>
          <button onClick={async()=>{
            if(await fetchOpen()){
                   setBool(true)
                  console.log("jj");
                  
            }
          }} className='button'>שליחה</button>
         
        </div>
         {bool && <p id='exist'>!התלונה נשלחה בהצלחה</p>}
      </div>
    </div>
  )
}

export default SubmitSubmit
