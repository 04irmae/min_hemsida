
var bild = document.getElementById("markestisdag-img");

function randomImage() {
	imageArray = new Array(3);
	imageArray[0] = new Image();
	imageArray[0].src = new "./Images/markestisdag.jpg";
	imageArray[1] = new Image();
	imageArray[1].src = new "./Images/Campus.jpg";
	imageArray[2] = new Image();
	imageArray[2].src = new "./Images/campus2.jpg";

	var number = math.floor(Math.random() * imageArray.length);
	bild.src = imageArray[number].src;
}