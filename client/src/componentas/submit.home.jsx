import React, { useState } from 'react'
import { Link } from 'react-router'

function Submit() {
  return (
    <div className='allSubmit'>
      <h1>תיבת תלונות אנונימיות בבסיס צבאי</h1>
      <p className='font'> שלחו תלונה בצורה ברורה</p>
      <Link to={"/submit"} className='button'>שליחת תלונה</Link>
    </div>
  )
}

export default Submit
