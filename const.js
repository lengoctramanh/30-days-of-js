const user={
    name:"Alice",
    age:20
}
user.age=23//gán giá trị mềm 
console.log(user)

//CÁCH DÙNG KINH ĐIỂN CỦA CONST
// 1.KHAI BÁO HẰNG
const status=""
const STATUS ={
    SUCCESS: "success",
    ERROR:"error",
    LOADING:"loading"
}

if(status===STATUS.SUCCESS){
    console.log("Success")
}
// 2.OBJECT
const user_inf ={
    name:"Jen",
    age:30,
    contact:{
        email:"letramanh21820052@gmail.com",
        phone:"01234556789",
        address:{
city:"HCM",
district:"Thu Duc"
        }
    }

}
// ==> QUÁ PHỨC TẠP DÙNG DESTRUCTURING
console.log(user_inf.contact.address.city)
// 3.ARRAY

const numbers=[1,2,3]
numbers[0]=5
numbers.push(6)
numbers.pop(7)
console.log(numbers)

// 4.FUNCTION

const isCheck=(a,b)=> {
    return a<b ?"True":"False"
}
console.log(isCheck(2,4))


// 5.DESTRUCTURING
const {district,}= user_inf.contact.address
console.log(district)

const {address,phone,email}=user_inf.contact
console.log(address,phone,email)
// 6.IMPORT MODULES

import React from "react" 
import {useState} from "reacr"
// 7.TRONG VÒNG LOOP
// FOR EACH: LẶP QUA TỪNG PHẦN TỬ TRONG MẢNG
 const nums=[10,20,30]
 nums.forEach((num)=>{
    console.log(num)
 })

// 8.REACT (THỰC CHIẾN): SANG JS KHÁC