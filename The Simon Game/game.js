// Array of button colors used in the game
var buttonColours = ["red", "blue", "green", "yellow"];

// Stores the game's generated pattern
var gamePattern = [];
// Stores the user's clicked pattern
var userClickedPattern = [];

// To track whether the game has started or not
var started = false;
// To track the current level
var level = 0;

// Detect keypress to start the game only once
$(document).keypress(function() {
  if (!started) {
    // Update the title with current level
    $("#level-title").text("Level " + level);
    // Generate the first sequence
    nextSequence();
    started = true;
  }
});

// Detect button click events
$(".btn").click(function() {

  // Identify which button was clicked
  var userChosenColour = $(this).attr("id");
  // Add it to the user's pattern array
  userClickedPattern.push(userChosenColour);

  // Play sound and animate the button
  playSound(userChosenColour);
  animatePress(userChosenColour);

  // Check the user's answer for the latest click
  checkAnswer(userClickedPattern.length-1);
});

// Function to check user's answer
function checkAnswer(currentLevel) {

    // Compare user's current click with the game's pattern
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

      console.log("success");

      // If user has completed the sequence correctly
      if (userClickedPattern.length === gamePattern.length){
        // Move to the next sequence after a short delay
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }

    } else {

      // Wrong answer
      console.log("wrong");

      playSound("wrong");

      // Add and remove the red flash effect
      $("body").addClass("game-over");
      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

      // Update title to restart message
      $("#level-title").text("Game Over, Press Any Key to Restart");

      // Reset everything
      startOver();
    }

}

// Function to generate the next color in the sequence
function nextSequence() {

  // Reset the user pattern for the new level
  userClickedPattern = [];
  level++;
  $("#level-title").text("Level " + level);

  // Generate a random number from 0 to 3
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  // Add selected color to game pattern
  gamePattern.push(randomChosenColour);

  // Flash animation for the chosen button
  $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
  // Play the respective sound
  playSound(randomChosenColour);
}

// Function to play sound for each color
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// Function to animate button presses
function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

// Reset all game values to restart
function startOver() {

  level = 0;
  gamePattern = [];
  started = false;
}
