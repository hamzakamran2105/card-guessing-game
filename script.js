$(document).ready(function () {

    var symbols = ["🍎", "🍌", "🍇", "🍒", "🐶", "🐱", "🌟", "🔥"];
    var cards = symbols.concat(symbols);
    var flippedCards = [];
    var matchedPairs = 0;
    var moves = 0;
    var timerStarted = false;
    var seconds = 0;
    var timerInterval;

    function shuffle(array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
        return array;
    }

    function createBoard() {
        shuffle(cards);
        $("#gameBoard").empty();
        for (var i = 0; i < cards.length; i++) {
            var cardDiv = $("<div>").addClass("card").attr("data-symbol", cards[i]);
            $("#gameBoard").append(cardDiv);
        }
    }

    function startTimer() {
        timerInterval = setInterval(function () {
            seconds++;
            $("#timer").text(seconds);
        }, 1000);
    }

    $(document).on("click", ".card", function () {
        var card = $(this);

        if (card.hasClass("flipped") || card.hasClass("matched") || flippedCards.length >= 2) {
            return;
        }

        if (!timerStarted) {
            timerStarted = true;
            startTimer();
        }

        card.addClass("flipped");
        card.text(card.attr("data-symbol"));
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            moves++;
            $("#moves").text(moves);

            var card1 = flippedCards[0];
            var card2 = flippedCards[1];

            if (card1.attr("data-symbol") === card2.attr("data-symbol")) {
                card1.addClass("matched");
                card2.addClass("matched");
                matchedPairs++;

                var matchAudio = document.getElementById("matchSound");
                matchAudio.currentTime = 0;
                matchAudio.play().catch(function () {});

                flippedCards = [];

                if (matchedPairs === symbols.length) {
                    clearInterval(timerInterval);
                    $("#winMessage").fadeIn();
                }
            } else {
                var wrongAudio = document.getElementById("wrongSound");
                wrongAudio.currentTime = 0;
                wrongAudio.play().catch(function () {});

                setTimeout(function () {
                    card1.removeClass("flipped").text("");
                    card2.removeClass("flipped").text("");
                    flippedCards = [];
                }, 1000);
            }
        }
    });

    createBoard();

});
