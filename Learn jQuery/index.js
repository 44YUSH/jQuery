// Selecting Elements :   .css
// $("h1").css("color", "red");

//.............................................
// Manipulating Styles :
 
// console.log($("h1").css("color")); -- for getting the value.
// $("h1").addClass("Style");
// $("h1").removeClass("Style");

//Using attributes of two class -
// $("h1").addClass("Style margin-50");

//Boolean output -
// $("h1").hasClass("margin-50"); --  (o/p : TRUE)

//.............................................
// MANIPULATING TEXT :

// Directly changes all the texts of selected class or id -
// $("button").text("Don't Click Me !");

//.............................................
// ADDING EVENT-LISTRENERS :

// Clicking the button will change the attributes -
// $("button").click(function(){
//     $("p").css("color", "red");
// });

// Record what KEY is pressed on the page-
// $("body").keypress(function(event){
//     console.log(event.key);
// });

// Q.) WAP to change the H1 to the KEY that you had pressed in the page ?
// $("body").keypress(function(event){
//     $("h1").text(event.key);
// });

// EASY WAYS for EVENT-LISTNERS is to use ' .on() ' -
// $("p").on("mouseover", function(){
//     $("p").css("color", "blue");
// });
// $("button").click(function(){
//     $("p").css("color", "black");
// });

//.............................................
// ADDING & REMOVING ELEMENTS WITH jQUERY :


// $("h1").before("<button>before</button>"); 
// $("h1").after("<button>after</button>");
// $("h1").append("<button>append</button>");
// $("h1").prepend("<button>prepend</button>");

// $("button").remove(); //removes every button

//.............................................
// WEBSITE ANIMATIONS : 

// Hide the Paragraph.
// $(".hideShow").on("click", function(){
//     $("p").toggle();
// });

// Fade In & Out :
//FADE OUT
// $(".fade").on("click", function(){
//     $("h1").fadeOut();
// });

// FADE IN 
// $(".fade").on("click", function(){
//     $("h1").fadeIn();
// });

// SLIDE UP & DOWN : 
// SLIDE UP 
// $(".slide").on("click", function(){
//     $("h1").slideUp();
// });

// // SLIDE DOWN
// $(".slide").on("click", function(){
//     $("h1").slideDown();
// });

// SLIDE TOGGLE 
// $(".slide").on("click", function(){
//     $("h1").slideToggle();
// });

// GRADUAL ANIMATION:
// Opacity 
// * NOTE : Use { } for numeric values like opacity , margin , border , etc. (NOT - color)
// $(".animate").on("click", function(){
//     $("h1").animate({opacity : 0.5}); // use { } braces.
// });

// MARGIN
// $(".animate").on("click", function(){
//     $("h1").animate({margin : 10}); // use { } braces.
// });

// MERGE ANIMATIONS:
// $(".animate").on("click", function(){
//     $("h1").slideUp().slideDown().animate({margin : 100}); // use { } braces.
// });