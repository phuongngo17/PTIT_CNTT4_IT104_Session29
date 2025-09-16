import React from 'react'

export default function Bai1_2() {
  const getProduct = () => {
    fetch("http://localhost:8080/product")
      .then(res => res.json())
      .then(data => {
        console.log("Danh sach san pham");
        console.log(data);
      })
  }
  getProduct();
  return (
    <div>
      
    </div>
  )
}
