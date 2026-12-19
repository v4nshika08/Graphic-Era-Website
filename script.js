const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
const form=document.getElementById("contactForm");
if(form){
 const rules={
  name:v=>/^[A-Za-z][A-Za-z .'-]{2,}$/.test(v)||"Enter your full name (letters only, at least 3 characters).",
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||"Enter a valid email address.",
  phone:v=>/^[6-9]\d{9}$/.test(v)||"Enter a 10-digit mobile number starting with 6-9.",
  topic:v=>v!==""||"Choose a subject.",
  message:v=>v.length>=10&&v.length<=500||"Message must be 10 to 500 characters."
 };
 const check=id=>{const f=document.getElementById(id),r=rules[id](f.value.trim()),e=document.getElementById(id+"Err");
  e.textContent=r===true?"":r;f.classList.toggle("bad",r!==true);return r===true;};
 Object.keys(rules).forEach(id=>document.getElementById(id).addEventListener("blur",()=>check(id)));
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const ok=Object.keys(rules).map(check).every(Boolean),s=document.getElementById("formStatus");
  s.className=ok?"form-note ok":"form-note";
  s.textContent=ok?"Thank you. All entries are valid. This demo does not send the message; please use the university's official contact page for enquiries.":"Please correct the highlighted fields.";
  if(ok)form.reset();
 });
}
