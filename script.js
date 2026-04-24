window.addEventListener("scroll",function(){
const observer=new
IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)
{entry.target.classList.add('active')}})});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
let cards=document.querySelectorAll('.feature-box,.stat-card,.price-card');
cards.forEach(card=>{
let pos=card.getBoundingClientRect().top;
if(pos<window.innerHeight-100){
card.style.opacity="1";
card.style.transform="translateY(0)";
}
});
});
let form=document.getElementById("contactForm");
if(form){
form.addEventListener("submit",function(e){
e.preventDefault();
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let error=document.getElementById("errorMessage");
let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
let phonePattern=/^[0-9+ ]{8,15}$/;
if(name.length<3){
error.innerHTML="Enter valid name";
error.style.color="red";
return;
}
if(!email.match(emailPattern)){
error.innerHTML="Invalid email address";
error.style.color="red";
return;
}
if(!phone.match(phonePattern)){
error.innerHTML="Invalid phone number";
error.style.color="red";
return;
}
error.innerHTML="Message Sent Successfully";
error.style.color="green";
form.reset();
});
}