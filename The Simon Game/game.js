// 1.
alert("hello");

// 2.
var colors = ["red", "blue", "green", "yellow"];

    // 4.
    var userClickedPattern = [];
    $(".btn").click(function(){
        var userChosenColor = $(this).attr("id");
        userClickedPattern.push(userChosenColor);
    });

var gamePattern = [];
function nextSequence(){
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = colors[randomNumber];
    gamePattern.push(randomChosenColor);

    // 3.
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    var sound = new Audio("sounds/" + randomChosenColor + ".mp3");
    sound.play();
}