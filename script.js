// Scroll Animation

const cards =
document.querySelectorAll(".cards div");


const observer =
new IntersectionObserver(entries=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";

}


});


});



cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition="1s";


observer.observe(card);

});





// Kontaktformular


document
.getElementById("contactForm")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let name =
document.getElementById("name").value;


let company =
document.getElementById("company").value;


let phone =
document.getElementById("phone").value;


let email =
document.getElementById("email").value;


let message =
document.getElementById("message").value;



let mail = `

Name:
${name}


Firma:
${company}


Telefon:
${phone}


E-Mail:
${email}


Nachricht:
${message}

`;



window.location.href =

"mailto:itlennestadt@gmail.com"
+
"?subject=Neue Anfrage IT Lennestadt"
+
"&body="
+
encodeURIComponent(mail);



document.getElementById("success").innerHTML=

"Vielen Dank! Ihr Mailprogramm wird geöffnet.";

});