// let max=prompt("eneter the maximun number");
// let num= Math.floor(Math.random()*max)+1;
// let guess=prompt("enter number");

// while(true){
//     if(guess==="quit"){
//         break;
//     }
//    else if(guess===num){
//         console.log("consgrates");
//     }
//     else{
//       console.log("try again")
//     }
// }

// function dice(){
//     let num=Math.floor(Math.random()*6);
//     console.log(num);
// }
// dice();

function sum(n){
    let s=0;
    for(let i=0;i<=n;i++){
        s+=1;
    }
    return s;
}
console.log(sum(5));