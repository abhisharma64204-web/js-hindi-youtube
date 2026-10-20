//var c = 30  //var ko kabhi use nhi karenge kyuki ye loop k bahar bh value de deta h problem create kar deta h
//{}  ye curly brackets ko hi scope kahte h
let a=300
if(true){
    let a =10
    const b=20
    console.log("INNER :",a) // ye block scope mai h

}
console.log(a);   // ye waala a global scope mai h
//console.log(b)