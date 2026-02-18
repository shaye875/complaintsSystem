import React, { useContext, useEffect, useState } from 'react'
import { UseContext } from '../App'

function ListComplaints() {
    const [selectBy, setSelectBy] = useState("all")
    const [list1, setList] = useState([])
    const [cahngh, setChangh] = useState(false)
    async function getList() {
        const res = await fetch("http://localhost:3000/api/complaints", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                token: localStorage.getItem("token")
            }
        })             
        const answer = await res.json()
        if(answer["false"] !== "token not good"){
              setList(answer)
        }else{
            window.open("http://localhost:5173/")
            window.close("http://localhost:5173/list")
        }
    }
    if (list1.length === 0) {
        getList()
    }
    useEffect(()=>{
       getList()
    },[selectBy])
    return (
        <div id='allSubmit3'>
            <h1>רשימת תלונות</h1>
            <div id='listbuttons'>
                <div id='buttonslist'>
                    <button onClick={()=>{
                        setChangh(false)
                    }} className='buttonop'>הכל</button>
                    <button onClick={() => {
                        setSelectBy("אוכל")
                        setChangh(true)
                    }} className='buttonop'>אוכל</button>
                    <button onClick={() => {
                        setSelectBy("ציוד")
                        setChangh(true)
                    }} className='buttonop'>ציוד</button>
                    <button onClick={() => {
                        setSelectBy("פקודות")
                        setChangh(true)
                    }} className='buttonop'>פקודות</button>
                    <button onClick={() => {
                        setSelectBy("אחר")
                        setChangh(true)
                    }} className='buttonop'>אחר</button>
                </div>
                <table id='table'>
                    <tr>
                        <th>תחום</th>
                        <th>תוכן התלונה</th>
                        <th>זמן</th>
                    </tr>
                    {console.log(list1)
                    }
                    {cahngh && list1.filter((item1) => (item1.category === selectBy))
                        .map((item) => {
                            return (
                                <tr>
                                    <td>{item.category}</td>
                                    <td>{item.message}</td>
                                    <td>{item.createdAt}</td>
                                </tr>
                            )
                        })}
                    {cahngh === false && list1.map((item) => {
                            return (
                                <tr>
                                    <td>{item.category}</td>
                                    <td>{item.message}</td>
                                    <td>{item.createdAt}</td>
                                </tr>
                            )
                        })}
                </table>
                <br />
            </div>
        </div>
    )
}

export default ListComplaints