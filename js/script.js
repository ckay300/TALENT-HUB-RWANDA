// ======================================
// TALENT HUB RWANDA - MAIN SCRIPT
// ======================================


document.addEventListener("DOMContentLoaded", function(){


/* ==========================
   PAGE LOADER
========================== */

const loader = document.getElementById("loader");

if(loader){

    window.addEventListener("load", function(){

        setTimeout(function(){

            loader.style.opacity = "0";

            setTimeout(function(){

                loader.style.display = "none";

            },500);


        },1000);

    });

}



/* ==========================
   STICKY HEADER
========================== */

const header = document.querySelector("header");


if(header){

    window.addEventListener("scroll",function(){

        if(window.scrollY > 50){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });

}



/* ==========================
   ACTIVE NAVIGATION
========================== */

const navLinks = document.querySelectorAll("nav a");


navLinks.forEach(function(link){

    if(link.href === window.location.href){

        link.classList.add("active");

    }

});





/* ==========================
   SMOOTH SCROLL
========================== */

const scrollLinks = document.querySelectorAll('a[href^="#"]');


scrollLinks.forEach(function(link){

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );


        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});





/* ==========================
   BACK TO TOP BUTTON
========================== */

const topButton = document.createElement("button");


topButton.innerHTML = "↑";

topButton.id = "topButton";


document.body.appendChild(topButton);



window.addEventListener("scroll",function(){


    if(window.scrollY > 300){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }


});



topButton.addEventListener("click",function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});





/* ==========================
   GALLERY FILTER
========================== */


const filterButtons = document.querySelectorAll(
".filter-section button"
);


const galleryCards = document.querySelectorAll(
".gallery-card"
);



filterButtons.forEach(function(button){


    button.addEventListener("click",function(){


        filterButtons.forEach(function(btn){

            btn.classList.remove("active");

        });



        button.classList.add("active");



        let filter = button.textContent
        .toLowerCase()
        .trim();



        galleryCards.forEach(function(card){


            let category = card.dataset.category;



            if(filter === "all"){

                card.style.display="block";

            }


            else if(
                filter === "photos" &&
                category === "photo"
            ){

                card.style.display="block";

            }


            else if(
                filter === "videos" &&
                category === "video"
            ){

                card.style.display="block";

            }


            else{

                card.style.display="none";

            }


        });


    });


});







/* ==========================
   CONTACT FORM VALIDATION
========================== */


const contactForm = document.querySelector(
".contact-form"
);



if(contactForm){


contactForm.addEventListener("submit",function(e){


const name =
contactForm.querySelector("[name='name']").value.trim();


const email =
contactForm.querySelector("[name='email']").value.trim();


const phone =
contactForm.querySelector("[name='phone']").value.trim();


const subject =
contactForm.querySelector("[name='subject']").value.trim();


const message =
contactForm.querySelector("[name='message']").value.trim();



if(name.length < 3){

    e.preventDefault();

    alert("Please enter your full name");

    return;

}



const emailCheck =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;



if(!emailCheck.test(email)){


    e.preventDefault();

    alert("Enter valid email address");

    return;

}




const phoneCheck =
/^[0-9+\-\s]{8,15}$/;



if(!phoneCheck.test(phone)){


    e.preventDefault();

    alert("Enter valid phone number");

    return;

}




if(subject.length < 3){


    e.preventDefault();

    alert("Enter subject");

    return;

}





if(message.length < 10){


    e.preventDefault();

    alert("Message is too short");

    return;

}





const sendButton =
contactForm.querySelector(".btn");



if(sendButton){

sendButton.innerHTML =
'<i class="fas fa-spinner fa-spin"></i> Sending...';


sendButton.disabled=true;


}



});


}






/* ==========================
   SCROLL REVEAL
========================== */


const revealElements =
document.querySelectorAll(
".card,.gallery-card,.contact-info,.contact-form,.hero,.about-content"
);



revealElements.forEach(function(element){


element.style.opacity="0";

element.style.transform=
"translateY(40px)";

element.style.transition=
"0.8s";


});




function reveal(){


revealElements.forEach(function(element){


let position =
element.getBoundingClientRect().top;



if(position <
window.innerHeight - 100){


element.style.opacity="1";

element.style.transform=
"translateY(0)";


}



});


}



window.addEventListener(
"scroll",
reveal
);


reveal();






/* ==========================
   SCROLL PROGRESS BAR
========================== */


const progressBar =
document.createElement("div");


progressBar.id="progressBar";


document.body.appendChild(progressBar);



window.addEventListener("scroll",function(){


let height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;



let progress =
(window.scrollY / height) * 100;



progressBar.style.width =
progress + "%";



});






/* ==========================
   IMAGE HOVER EFFECT
========================== */


const images =
document.querySelectorAll("img");



images.forEach(function(image){


image.addEventListener(
"mouseover",
function(){

image.style.transform="scale(1.05)";
image.style.transition="0.4s";

});


image.addEventListener(
"mouseout",
function(){

image.style.transform="scale(1)";

});


});



});
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Gufunga menu nyuma yo gukanda link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});