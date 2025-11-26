let usersc=0;
let compsc=0;
let userScore=document.querySelector("#user");
let compScore=document.querySelector("#comp");
const turn=document.querySelectorAll(".turn1");
let msg=document.querySelector("#msg");


const showWinner=(win,Your,Comp)=>{
    if(win){
      msg.innerText=`Congratulation your ${Your} beats ${Comp}`;
      msg.style.backgroundColor="green";
      usersc++;
      userScore.innerText=usersc;
    }else if(!win){
         msg.innerText=`${Comp} beats your ${Your}`;
         msg.style.backgroundColor="red";
         compsc++;
         compScore.innerText=compsc;
    }else{
         msg.innerText="Game draw";
    }

}

const compChoice=()=>{
    const options=["rock","paper","scissor"]
    const randomId= Math.floor(Math.random() *3);
     return options[randomId];
}

const playGame=(userCh)=>{
    let iswin; 
   const compCh=compChoice();
   if(userCh===compCh){
    msg.innerText="Game Draw";
   }else if( userCh==="rock" && compCh=="scissor" ||
             userCh==="paper" &&   compCh=="rock" ||  
             userCh==="scissor" && compCh=="paper"){
                iswin=true;
                 showWinner(iswin,userCh,compCh);
             }
else{
    iswin=false;
    showWinner(iswin,userCh,compCh);
}
}


turn.forEach((a)=>{
    a.addEventListener("click",()=>{
        const userCh=a.getAttribute("id");
        playGame(userCh);
    })
})