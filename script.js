const departments = [
"Aerospace Engineering","Agriculture","Biosciences","Biotechnology","Business Management",
"Chemistry","Civil Engineering","Commerce","Computer Applications","Computer Science and Engineering",
"Electrical Engineering","Electronics and Communication Engineering","Environmental Science",
"Food Science and Technology","Hospitality Management","Humanities and Social Sciences","Law",
"Management","Mathematics","Mechanical Engineering","Microbiology","Nursing","Paramedical Sciences",
"Personality Development and Career Counselling","Petroleum Engineering and Earth Sciences","Physics","School of Design"
];
const grid=document.getElementById("departmentGrid");
if(grid) departments.forEach((name,i)=>{
 const article=document.createElement("article");article.className="card";
 const heading=document.createElement("h3");heading.textContent=name;
 const desc=document.createElement("p");desc.textContent="Explore learning opportunities, subject areas, practical work and academic pathways in this discipline.";
 const tag=document.createElement("span");tag.className="tag";tag.textContent="Academic department";
 article.append(heading,desc,tag);grid.appendChild(article);
});
const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
const contactForm=document.getElementById("contactForm");
if(contactForm) contactForm.addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.currentTarget;
 if(!form.reportValidity()) return;
 document.getElementById("formStatus").textContent="Thank you. The form entries are valid. This demonstration does not transmit the message; please use the university's official contact page to send an enquiry.";
});
