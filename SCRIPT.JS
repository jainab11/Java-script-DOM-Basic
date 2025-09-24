 var istatus = document.querySelector("h5")
 var btn = document.querySelector("#add")
 var check = 0
//  var remove=document.querySelector("#remove")
 btn.addEventListener("click",function(){
    if(check == 0){
        istatus.innerHTML= "Friendssss  Yeeee!!!"
        istatus.style.color = "Green"
        btn.innerHTML="Remove Freind"
        console.log("hui  hui hui ")
        check = 1
     }else{
        istatus.innerHTML= "Stranger"
           istatus.style.color= "red"
           btn.innerHTML= "Add Friend"
        check=0
         }
 })


 
//  remove.addEventListener("click",function(){
//     istatus.innerHTML= "Stranger"
//     istatus.style.color= "red"
//  })