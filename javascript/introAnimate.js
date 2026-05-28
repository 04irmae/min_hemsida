/***
 * Intro animation for new visitor of website
 */
$(document).ready(function(){
	//Separates the header so each character can be animated
	$(".card-headers h1").html(function(index, html){
		return html.replace(/\S/g, "<span>$&</span>");
	});

	//Only triggers when first time visiting
	if(!sessionStorage.getItem('visited')){
        sessionStorage.setItem('visited', true);

		//Using anime.js for more complex animations
		anime
			.timeline({duration: 2000})
			//Ease in content
			.add({
				targets: ".container",
				opacity: [0, 1],
				translateY: [100, 0],
				duration: 1000,
				easing: 'easeInOutQuint'
			}, '+=200')
			//Type effect on header
			.add({
				targets: ".card-headers h1 > span",
				opacity: [0, 1],
				delay: anime.stagger(100),
				duration: 1,
				easing: 'linear'
			})
			//Ease in home button from above
			.add({
				targets: ".home-logo",
				top: [-50, 7],            
				opacity: [0, 1],
				duration: 500,
				easing: 'easeOutQuint'
			}, '+=200')
			//Ease in navbar from above
			.add({
				targets: ".navbar-wide, .navbar-resp",
				translateY: [-50, 0],
				opacity: [0, 1],
				duration: 500,
				easing: 'easeInOutQuint'
			}, '-=590')
			;
	}

	//Only do type effect on header if already visited
	else if(sessionStorage.getItem('visited')){
		anime
			.timeline({duration: 1000})
			.add({
				targets: ".card-headers h1 > span",
				opacity: [0, 1],
				delay: anime.stagger(80),
				duration: 1,
				easing: 'linear'
			})
		
	}
});