const accortionHeader=document.querySelectorAll(".accortion-header")
const accortionContent=document.querySelectorAll('.accortion-content');


accortionHeader.forEach((header)=>{
   header.addEventListener('click',()=>{
    const item=header.parentElement;
    const content=item.querySelector(".accortion-content")

    accortionContent.forEach((othercontent)=>{
        if(othercontent!==content){
            othercontent.classList.remove("active");
            othercontent.style.maxHeight=null
        }
    })
    content.classList.toggle("active");

    if(content.classList.contains("active")){
        content.style.maxHeight=content.scrollHeight +"px"
    }else{
        content.style.maxHeight=null
    }
   })
})

