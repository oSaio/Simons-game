
var buttonColors = ["red", "blue", "green", "yellow"];

var gamePattern = [];
var userClickedPattern = [];

var started = false;
var level = 0;

// Start with any key, or a tap/click anywhere on the page
$(document).on("keydown click", function () {
    if (!started) {

        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;

    }
});

$(".btn").on("click", function (event) {

    // Before the game starts, let the tap reach the document so it starts the game
    if (!started) {
        return;
    }

    // Otherwise a wrong answer would restart the game straight away
    event.stopPropagation();

    // Ignore extra taps while waiting for the next level
    if (userClickedPattern.length === gamePattern.length) {
        return;
    }

    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);

    playSound(userChosenColor);

    animatePress(userChosenColor);
    //2
    var lastAnswerIndex = userClickedPattern.length - 1;

    checkAnswer(lastAnswerIndex)


})

function nextSequence() {
    userClickedPattern = [];

    level++;

    $("#level-title").text("Level " + level);

    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    $("#" + randomChosenColor).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);

}

// Sounds are generated in the browser, so no audio files are needed
var sounds = {
    green: { frequency: 415, type: "triangle", duration: 0.35 },
    red: { frequency: 310, type: "triangle", duration: 0.35 },
    yellow: { frequency: 252, type: "triangle", duration: 0.35 },
    blue: { frequency: 209, type: "triangle", duration: 0.35 },
    wrong: { frequency: 110, type: "sawtooth", duration: 0.8 }
};

var audioContext;

function playSound(name) {

    // Browsers only allow sound after a key press or click, so create this on first use
    if (!audioContext) {
        audioContext = new AudioContext();
    }
    audioContext.resume();

    var sound = sounds[name];
    var now = audioContext.currentTime;
    var end = now + sound.duration;

    var oscillator = audioContext.createOscillator();
    oscillator.type = sound.type;
    oscillator.frequency.value = sound.frequency;

    // Fade in and out to avoid clicking noises
    var volume = audioContext.createGain();
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.3, now + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(end);

}

function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed");

    setTimeout(() => {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}
//1
function checkAnswer(currentLevel) {
    //3
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        console.log("success");
//3
        if (userClickedPattern.length === gamePattern.length) {
            //5
            setTimeout(() => {
                nextSequence();
            }, 1000);
        }
    } else {
        console.log("wrong");
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(() => {
            $("body").removeClass("game-over")
        }, 200);
        $("h1").text("Game Over, Tap or Press Any Key to Restart");
        startOver();
    }
} 

function startOver() {
    level = 0;
    gamePattern=[];
    started = false;
}