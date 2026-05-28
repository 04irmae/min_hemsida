/*Basic colllapsible (normal javascript)*/
var item = document.getElementsByClassName('collapsible-active');
var i;

for (i=0; i < item.length; i++) {
	item[i].addEventListener("click", function(){
		this.classList.toggle("active");
		var content = this.nextElementSibling;

		if(content.style.maxHeight) {
			content.style.maxHeight = null;
			content.style.padding = null
		} else {
			content.style.paddingBottom = 32 + "px";
			content.style.maxHeight = (content.scrollHeight + 32) + "px";
		}
	})
}
