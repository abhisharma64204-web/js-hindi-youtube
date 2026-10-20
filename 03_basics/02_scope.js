//var c = 30  //var ko kabhi use nhi karenge kyuki ye loop k bahar bh value de deta h problem create kar deta h
//{}  ye curly brackets ko hi scope kahte h
let a=300
if(true){
    let a =10
    const b=20
    // console.log("INNER :",a) // ye block scope mai h

}
// console.log(a);   // ye waala a global scope mai h
//console.log(b)


function one(){
    const username ="Abhishek"
    function two(){
        const website = "Youtube"
        // console.log(username)
    }
    // console.log(website);
    two()

}
one()

if(true){
    const username = "Abhishek"
    if(username == "Abhishek"){
        const website= " youtube"
        // console.log(username + website);
    }
    // console.log(website);

}
// console.log(username);
  
/////*********************************** */
console.log(addone(5))  // yaha pr pahle bhi rakh sakte h,error nhi aayega
function addone (num){
    return num+1

}

// addtwo(5)   //yaha prmpahle declare nhi akr sakte because const mai store bhi kar rhe h yaha pr error aayega
const addtwo = function(num){    // we call it variable
    return num+2
}
addtwo(5)