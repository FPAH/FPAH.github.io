import Deck from "./cardgen_deck.js"

//map value object which gives to each value their numerical value
//needed for letter values to compare them and determine roundwinner in below function
const CARD_VALUE_MAP = {
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "10": 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14
}

const computerCardSlot = document.querySelector(".computer-card-slot")
const playerCardSlot = document.querySelector(".player-card-slot")
const computerDeckElement = document.querySelector(".computer-deck")
const playerDeckElement = document.querySelector(".player-deck")
const text = document.querySelector(".text")

//lets create empty variables for decks, round counter and stop bool
let playerDeck, computerDeck, inRound, stop

//wherever we click in document the function activates
document.addEventListener("click", () => {
  if (stop) {
    startGame()
    return
  }

  if (inRound) {
    cleanBeforeRound()
  } else {
    flipCards()
  }
})

//called immadiately upon startin/refreshin website
startGame()
function startGame() {
    //creates new array which is a pile of cards
  const deck = new Deck()
  //shuffles the new deck of cards
  deck.shuffle()

  //in game of war the deck is divided between 2 players
  //in case the deck has odd number of cards math ceil deals one card more randomly to one player
  const deckMidpoint = Math.ceil(deck.numberOfCards / 2)
  //deck will be created from first card to midpoint
  playerDeck = new Deck(deck.cards.slice(0, deckMidpoint))
  //deck will be created from midpoint to last card index
  computerDeck = new Deck(deck.cards.slice(deckMidpoint, deck.numberOfCards))
  inRound = false
  stop = false

  //console.log(playerDeck)
  //console.log(computerDeck)

  
  cleanBeforeRound()
}

function cleanBeforeRound() {
    //end of round
  inRound = false
  //clears card slots next to deck piles and middle of board as well
  computerCardSlot.innerHTML = ""
  playerCardSlot.innerHTML = ""
  text.innerText = ""

  updateDeckCount()
}

function flipCards() {
    //in middle of round
  inRound = true

  //this gives us cards, the pop function is in deck.js
  const playerCard = playerDeck.pop()
  const computerCard = computerDeck.pop()

  playerCardSlot.appendChild(playerCard.getHTML())
  //appends div for card into the computer card slot
  computerCardSlot.appendChild(computerCard.getHTML())

  updateDeckCount()

  if (isRoundWinner(playerCard, computerCard)) {
    text.innerText = "Win"
    //if i win i add both cards to bottom of my deck
    playerDeck.push(playerCard)
    playerDeck.push(computerCard)
  } else if (isRoundWinner(computerCard, playerCard)) {
    text.innerText = "Lose"
    //if i lose computer adds both cards to bottom of deck
    computerDeck.push(playerCard)
    computerDeck.push(computerCard)
  } else {
    text.innerText = "Draw"
    //each adds their card back to the deck
    playerDeck.push(playerCard)
    computerDeck.push(computerCard)
  }

  if (isGameOver(playerDeck)) {
    text.innerText = "You Lose!!"
    //eventlistener stops because bool condition
    stop = true
  } else if (isGameOver(computerDeck)) {
    text.innerText = "You Win!!"
    stop = true
  }
}

function updateDeckCount() {
  computerDeckElement.innerText = computerDeck.numberOfCards
  playerDeckElement.innerText = playerDeck.numberOfCards
}

//takes the two cards in game of war and determines which of the two is larger
function isRoundWinner(cardOne, cardTwo) {
  return CARD_VALUE_MAP[cardOne.value] > CARD_VALUE_MAP[cardTwo.value]
}

//ends when one of the decks hits zero cards in deck pile
function isGameOver(deck) {
  return deck.numberOfCards === 0
}

const sliders = [
  {
    slider: document.getElementById("chosencardnumber"), //the value of slider
    display: document.getElementById("chosencardnumberDisplay") //the displayed html we want to link to slider
  }, {
    slider: document.getElementById("chosensuitnumber"),
    display: document.getElementById("chosensuitnumberDisplay")
  }
];

sliders.forEach(({ slider, display }) => {

  function updateSlider() {
    display.textContent = slider.value;
    const percentage = ( //the range will be as big as the value divided by possible highest value, accounting for minimum
      (slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background = 
    //makes the range line into gradient color from left to right
    `linear-gradient(to right, 
     blue 0%,
     blue 25%, pink ${percentage}%, white 100%
    )`;
  }
  slider.addEventListener("input", updateSlider);
  updateSlider();
}
);