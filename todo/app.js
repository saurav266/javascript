let todo=[];

let req=prompt("what would you like to do");
while(req!="quit"){
    if(req=="new"){
        let newtodo=prompt("enter new todo");
        todo.push(newtodo);
        console.log("added todo");
    }
    else if(req=="list"){
        console.log("**********");
        for(let i=0;i<todo.length;i++){
            console.log(i+":"+todo[i]);
        }
        console.log("**********");
    }
    else if(req=="delete"){
        let index=prompt("enter index to delete");
        todo.splice(index,1);
        console.log("deleted todo");
    }
    req=prompt("what would you like to do");
} 