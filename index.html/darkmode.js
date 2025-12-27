const toggle = document.getElementById("darkToggle");

if(localStorage.getItem("dark")==="true") document.body.classList.add("dark");

toggle?.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("dark",document.body.classList.contains("dark"));
});
