function showSection(id){

document.querySelectorAll(".page").forEach(sec=>{
sec.style.display="none";
});

document.getElementById(id).style.display="flex";

window.scrollTo({
top:0,
behavior:"smooth"
});
}