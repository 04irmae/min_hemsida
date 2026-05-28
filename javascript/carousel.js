/**
 * Basic endless carousel.
 */

var track = document.querySelector(".carousel-track");
var slides = document.querySelectorAll(".carousel-slide");
var firstClone = slides[0].cloneNode(true);
var lastClone = slides[slides.length - 1].cloneNode(true);
var prev = document.querySelector(".prev");
var next = document.querySelector(".next");
var current = 1;

//Set a clone at beginning and end of list
track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

track.style.transform = 'translateX(-100%)'; 

//Slide right
next.addEventListener("click", function(){
	current++;
	track.style.transform = 'translateX(-' + (current * 100) + '%)';
})

//Slide left
prev.addEventListener("click", function(){
	current--;
	track.style.transform = 'translateX(-' + (current * 100) + '%)';
})

//This creates the endless scroll effect
track.addEventListener("transitionend", function(){
	//Move back to first slide w.o. animation
	if(current >= slides.length + 1){
		track.style.transition = 'none';
		current = 1;
		track.style.transform = 'translateX(-' + (current * 100) + '%)';
	}

	//Move back to last slide w.o. animation
	if(current <= 0){
		track.style.transition = 'none';
		current = slides.length;
		track.style.transform = 'translateX(-' + (current * 100) + '%)';
	}

	//Set back animation
	requestAnimationFrame(function(){
		requestAnimationFrame(function(){
			track.style.transition = '';
		})
	})	
})