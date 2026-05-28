/**
 * Smooth scrolling to another part of the same page
 */
$(document).on('click', 'a[href^="#"]', function(e) {

    var id = $(this).attr('href');

	//Check if id is empty
    var $id = $(id);
    if ($id.length === 0) {
        return;
    }

	//Prevent default action by link
    e.preventDefault();

    // top position relative to the document
    var pos = $id.offset().top - 100;

    // animated top scrolling
    $('body, html').animate({scrollTop: pos}, 1000);
});