
//4 suits and 13 values make up for 52 different cards
const SUITS = ["♠", "♣", "♥", "♦"]
const VALUES = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K"
]

//anything that encapsulates a pile of cards
export default class Deck{
    constructor(cards = freshDeck()){
        //this creates a deck which is fresh pile of card in order of creation
        this.cards = cards
    }

    //getter used in shuffle below
    //remaining cards in this deck
    get numberOfCards() {
        return this.cards.length
    }

    //shift takes the first element of array, removes it and returns it to us
    //normally pop function takes from bottom of array not top
    pop() {
        return this.cards.shift()
    }

    //this adds the card to bottom of deck appending new element to array
    push(card) {
        this.cards.push(card)
    }

    //if we want deck to be random we make it shuffle
    shuffle() {
        //sort function is made to sort in actual order, disrupting the usage of math random
        //this.cards.sort((a,b)=> Math.random() -.5)

        //instead we use number of cards iteration to give them random order index in deck
        for (let i = this.numberOfCards - 1; i > 0; i--) {
        const newIndex = Math.floor(Math.random() * (i + 1)) // floor makes a whole number = integer //random * i+1 to access the index number we didnt have before
        const oldValue = this.cards[newIndex] //swap the card we are currently on with new card //its intermediary value so we can get access to it before we overwrite the newindex value
        this.cards[newIndex] = this.cards[i]
        this.cards[i] = oldValue
        }
    }
}

//describes card numerical properties
class Card{
    constructor(suit, value){
        this.suit=suit
        this.value=value
    }

    //getter specifically for card
    //used below for gethtml
    //if either of these shows up, its black, otherwise its red
    get color() {
        return this.suit === "♣" || this.suit === "♠" ? "black" : "red"
    }

    //function to get html
    //when its inside of a class, we dont need to write 'function' as it is recognized automatically
    getHTML() {
        //we want to get an element of div
        const cardDiv = document.createElement("div")
        //inner text should be only a suit so lets use this knowledge to direct write suit like so
        cardDiv.innerText = this.suit
        //then we add the class and the color to this div
        cardDiv.classList.add("card", this.color)
        //string interpolation to get the value and suit
        cardDiv.dataset.value = `${this.value} ${this.suit}`
        //so now when we return this div, its a complete card!
        return cardDiv
    }
}

function freshDeck() {
    //flatmap condenses array of arrays into a singular array
  return SUITS.flatMap(suit => {
        return VALUES.map(value => {
            return new Card(suit, value)
        })
  })
}