import axios from 'axios';
import React from 'react'

export default function Bai03_04() {
    async function getStudents() {
        const res = await axios.get("http://localhost:8080/student");
        console.log("Thong tin sinh vien");
        console.log(res.data);
    }
    getStudents()
  return (
    <div>
      
    </div>
  )
}
