import axios from 'axios';
import React, { useEffect, useState } from 'react'
type User = {
  id: number,
  name: string,
}
export default function App() {
  const [users, setUsers] = useState<any>([]);

  async function getData() {
    let res = await axios.get("http://localhost:8080/users");
    console.log("res", res);
    setUsers([...res.data]);
  };
  
  useEffect(() => {
    getData();
  }, []);
  //tạo hàm thêm mới user
  const addUser = () => {
    
  }
  return (
    <div>
      học API
      <h1>danh sách user</h1>
      <input type="text" />
      <button onClick={addUser}>thêm user</button>
      <ul>
        {users.map((item: any, index: number) => {
          return <li key={index}> {item.name}</li>
        })}
      </ul>
    </div>
  )
}
