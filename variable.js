var a=10
if(true){
    //ghi đè biến bên ngoài
    var x=20
}
console.log(x)//20

let y=30
if(true){
    let y=40
    console.log(y)//40
}
//let ko ảnh hưởng bên ngoài 
console.log(y)//30


const z=10
// const z=50 ko cho gán lại giá trị 
console.log(z)

