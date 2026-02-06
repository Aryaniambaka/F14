let count =0
let y="Previous "
let countEl=document.getElementById("count-el")
let tT=document.getElementById("p")

function increment(){
    count=count+1
    countEl.innerText=count
   
    }
function incremen(){
    count=count-1
    if(count<0){ console.log(count)
        count=0
    }
    countEl.innerText=count


}
function save(){
    y+=count+" - "
    
    p.textContent=y


}