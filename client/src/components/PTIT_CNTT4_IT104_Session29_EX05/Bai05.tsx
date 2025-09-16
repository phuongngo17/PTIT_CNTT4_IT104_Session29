import axios from 'axios';
import React from 'react'

export default function Bai05() {
    async function getStudentId(id: number) {
        await axios.get(`http://localhost:8080/student/${id}`)
            .then(res => console.log(res.data))
            .catch(() => console.log("Khong co ban ghi"))
    }
    getStudentId(1);
    getStudentId(6);

  return (
    <div>
      
    </div>
  )
}
