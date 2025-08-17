// console.log("hello")
// console.log(":hi everyone")

// let a=3
// let b=4
// console.log(a+b)  

// string
// let msg="  saurav ";
// msg.trim(); 
// console.log(msg)
// prompt("enter your name")

// let password= prompt("enter your password");
// let newpass= password.trim();
// console.log(newpass.toUpperCase());
// for(let i=0;i<20;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }
const favMoview="Bahubali";
let guess=prompt("enter your fav movie");
while((guess!=favMoview) && (guess != "exit")){
    guess=prompt("wrong,enter your fav movie");
}
if(guess=="exit"){
    console.log("ok, you quit");
}
if(guess==favMoview){
    console.log("you got it right");
}