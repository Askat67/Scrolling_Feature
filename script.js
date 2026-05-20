window.addEventListener('scroll',function(){
    let scrollPosition=window.scrollY;
    let bg=document.getElementById("bg-layer");

    bg.style.transform="translateY("+(scrollPosition*0.5)+"px)";
    console.log(bg.style.transform);
});