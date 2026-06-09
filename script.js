const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.addEventListener('click', function() {
  navLinks.classList.toggle('open');
});

// close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('open');
  });
});







const textBox = document.querySelector(".heroText");
console.log(textBox);

const text =
  "Aspiring software engineer passionate about building web applications, solving problems, and continuously improving my craft.";
let i = 0;

 function Typewriter  () {
    if (i < text.length) {
      textBox.textContent += text[i];
      i++;

      setTimeout(Typewriter , 50)
    } 
    
    else {
      setTimeout(() => {
      textBox.textContent = "";
      i = 0;
      Typewriter ()
      
      }, 1000);
      
    }

  }
Typewriter();





// const names = ["Amadi Chinemerem", "a developer", "a graphic designer"];
// let index = 0;

// setInterval(() => {
//   document.querySelector(".names").textContent = names[index];
//   index = (index + 1) % names.length;
// }, 2000);




// IntersectionObserver = a security guard watching the door
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {       // "did it enter the screen?"
      entry.target.classList.add('visible'); // yes → show it
    }
  });
});

// tell the guard WHICH elements to watch
document.querySelectorAll('.reveal').forEach(function(el) {
  observer.observe(el);
});