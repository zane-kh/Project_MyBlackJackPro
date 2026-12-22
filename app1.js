//variable declaration
let shuffledDeck = [];
let wallet;
let bet;
let insuranceBet;
let isInsurance;
let p1Score = 0;
let dScore = 0;
let runningCount = 0;
let trueCount = 0;

//hands
p1Hand = [];
dHand = [];
p1HandSplit = [];

//DOM elements
const btnPlay = document.querySelector(".btnPlay");
const btnHit = document.querySelector(".btnHit");
const btnDeal = document.querySelector(".btnDeal");
const btnStand = document.querySelector(".btnStand");
const btnDouble = document.querySelector(".btnDouble");
const btnPlayAgain = document.querySelector(".btnPlayAgain");
const btnInsurance = document.querySelector(".btnInsurance");
const insuranceInput = document.querySelector(".insuranceBet");
const insuranceBetAmount = document.querySelector(".insuranceBetAmount");
const cardsInDeck = document.querySelector(".cardsInDeck");
const wallet_wallet = document.querySelector(".wallet");
const betAmount = document.querySelector(".bet");
const running_Count = document.querySelector(".runningCount");
const true_Count = document.querySelector(".trueCount");
const btnProMode = document.querySelector(".proMode");

const playerScore = document.querySelector(".playerScore");
const dealerScore = document.querySelector(".dealerScore");

const splashScreen = document.querySelector(".splashScreen");
const wager = document.querySelector(".wager");
const table = document.querySelector(".table");
const blackjacktable = document.querySelector(".blackjacktable");
const seeCards = document.querySelector(".seeCards");
const dealersCards = document.querySelector(".dealersCards");
const wagerAmount = document.querySelector("wager_amount");

const node1 = document.createElement("div");

//hide buttons on page load
playerScore.classList.add("hidden");
dealerScore.classList.add("hidden");
cardsInDeck.classList.add("hidden");
wallet_wallet.classList.add("hidden");
betAmount.classList.add("hidden");
true_Count.classList.add("hidden");
running_Count.classList.add("hidden");

//hide splashscreen function
function hideSplashscreen() {
  splashScreen.remove();

  node1.innerHTML =
    '<img src="./Loading Images/wager.webp"><div><label class="wager_text">How much are you bringing to the table?</label><input class="wager_amount" type="text" placeholder="£" required></div>';
  wager.appendChild(node1);
}

//hide splashscreen button
btnPlay.addEventListener("click", hideSplashscreen);

//hide wager screen function and load blackjack table
function hideWagerAmount() {
  wager.remove();
}

//hide wager screen button
wager.addEventListener("keypress", function (e) {
  const inputEl = document.querySelector("input");
  wallet = Number(inputEl.value);

  if (e.key === "Enter") {
    hideWagerAmount();
  }
  blackjacktable.classList.remove("hidden");
  btnDeal.classList.remove("hidden");
  wallet_wallet.classList.remove("hidden");
  betAmount.classList.remove("hidden");

  wallet_wallet.textContent = `$ ${wallet}`;

  if (betAmount.value == "") {
    btnDeal.classList.add("hidden");
  }
});

// deal button
btnDeal.addEventListener("click", dealP1);

// hit button
btnHit.addEventListener("click", Hit);

//stand button
btnStand.addEventListener("click", Stand);

//double button
btnDouble.addEventListener("click", Double);

let betInit;

//bet amount input
betAmount.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && betAmount.value !== "" && p1Hand.length < 1) {
    betInit = Number(betAmount.value);
    bet = betInit;
    btnDeal.classList.remove("hidden");
  }

  if (betAmount.value !== "") {
  }

  betAmount.textContent = `$ ${bet}`;
});

//insurance button
btnInsurance.addEventListener("click", function (e) {
  insuranceInput.classList.toggle("hidden");
  insuranceInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      insuranceBet = Number(insuranceInput.value);
      btnInsurance.classList.add("hidden");
      insuranceInput.classList.add("hidden");
      insuranceBetAmount.classList.remove("hidden");
      insuranceBetAmount.textContent = `${insuranceBet}`;
      isInsurance = true;
    }
  });
});

//play again button
btnPlayAgain.addEventListener("click", playAgain);

//build deck
let numberOfDecks = ["deck1", "deck2", "deck3", "deck4", "deck5", "deck6"];
let values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
let suits = ["clubs", "diamonds", "hearts", "spades"];
let deck = [];

function createDeck() {
  for (let x = 0; x < numberOfDecks.length; x++) {
    for (let y = 0; y < values.length; y++) {
      for (let z = 0; z < suits.length; z++) {
        deck.push([values[y], suits[z]]);
      }
    }
  }
}

//shuffle deck -- Fisher Yates
function shuffleDeck(array) {
  let curId = array.length;
  while (0 !== curId) {
    let randId = Math.floor(Math.random() * curId);
    curId -= 1;
    let temp = array[curId];
    array[curId] = array[randId];
    array[randId] = temp;
  }
  return array;
}

//True Count
function theTrueCount() {
  count = runningCount / shuffleDeck.length / 52;
  trueCount = count;
  true_Count.textContent = `${trueCount.toFixed(2)}`;
}

//Render player cards
function renderPlayersCards() {
  p1Hand.forEach(function (num, i, arr) {
    let card = `${num[0]}_of_${num[1]}`;
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card}.png`);
    seeCards.appendChild(image1);
    if (i % 2 == 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${5 * i}deg)`;
    } else if (i % 2 !== 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${-5 * i}deg)`;
    }
  });
}

//Render dealers draw cards
function renderDealersDrawCards() {
  dHand.forEach(function (num, i, arr) {
    let card1 = `${num[0]}_of_${num[1]}`;
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card1}.png`);
    if (i == 1) {
      image1.setAttribute("src", `./Cards/black_joker.png`);
    }
    dealersCards.appendChild(image1);
    if (i % 2 == 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${-5 * i}deg)`;
    } else if (i % 2 !== 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${5 * i}deg)`;
    }
  });
}

//Render dealers cards
function renderDealersCards() {
  dHand.forEach(function (num, i, arr) {
    let card1 = `${num[0]}_of_${num[1]}`;
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card1}.png`);
    dealersCards.appendChild(image1);
    if (i % 2 == 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${-5 * i}deg)`;
    } else if (i % 2 !== 0) {
      image1.style.transform = `translateX(${50 * i}%) rotate(${5 * i}deg)`;
    }
  });
}

//Clear Table
function renderClearTable(parent) {
  while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
  }
}

//Calculate running count, dealers score, and players score on draw
function calcScore() {
  p1Hand.forEach(function (num, i, arr) {
    if (
      num.includes("2") ||
      num.includes("3") ||
      num.includes("4") ||
      num.includes("5") ||
      num.includes("6") ||
      num.includes("7") ||
      num.includes("8") ||
      num.includes("9") ||
      num.includes("10")
    ) {
      p1Score += Number(p1Hand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      p1Score += 10;
    } else if (num.includes("A")) {
      p1Score += 11;
    } else if (p1Hand[i]["0"] == p1Hand[i - 1]["0"]) {
      console.log("split");
    }
  });
  for (let i = 0; i < 1; i++) {
    if (
      dHand[0].includes("2") ||
      dHand[0].includes("3") ||
      dHand[0].includes("4") ||
      dHand[0].includes("5") ||
      dHand[0].includes("6") ||
      dHand[0].includes("7") ||
      dHand[0].includes("8") ||
      dHand[0].includes("9") ||
      dHand[0].includes("10")
    ) {
      dScore += Number(dHand[0]["0"]);
    } else if (
      dHand[0].includes("J") ||
      dHand[0].includes("Q") ||
      dHand[0].includes("K")
    ) {
      dScore += 10;
    } else if (dHand[0].includes("A")) {
      dScore += 11;
    }
  }
  playerScore.textContent = p1Score;
  dealerScore.textContent = dScore;
}

//Calculate running count, dealers score, and players score after hit or stand or double
function calcScore2() {
  p1Score = 0;
  p1AceCount = 0;
  p1Hand.forEach(function (num, i, arr) {
    if (
      num.includes("2") ||
      num.includes("3") ||
      num.includes("4") ||
      num.includes("5") ||
      num.includes("6") ||
      num.includes("7") ||
      num.includes("8") ||
      num.includes("9") ||
      num.includes("10")
    ) {
      p1Score += Number(p1Hand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      p1Score += 10;
    } else if (num.includes("A")) {
      p1Score += 11;
      p1AceCount++;
    }
  });
  dScore = 0;
  dAceCount = 0;
  dHand.forEach(function (num, i, arr) {
    if (
      num.includes("2") ||
      num.includes("3") ||
      num.includes("4") ||
      num.includes("5") ||
      num.includes("6") ||
      num.includes("7") ||
      num.includes("8") ||
      num.includes("9") ||
      num.includes("10")
    ) {
      dScore += Number(dHand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      dScore += 10;
    } else if (num.includes("A")) {
      dScore += 11;
      dAceCount++;
    }
  });
  playerScore.textContent = p1Score;
  dealerScore.textContent = dScore;
}

//calucate score with ace as either 1 or 11
function calcScore3() {
  calcScore2();
  if (p1AceCount > 0 && p1Score > 21) {
    p1Score = 0;
    p1Hand.forEach(function (num, i, arr) {
      if (
        num.includes("2") ||
        num.includes("3") ||
        num.includes("4") ||
        num.includes("5") ||
        num.includes("6") ||
        num.includes("7") ||
        num.includes("8") ||
        num.includes("9") ||
        num.includes("10")
      ) {
        p1Score += Number(p1Hand[i]["0"]);
      } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
        p1Score += 10;
      } else if (num.includes("A")) {
        p1Score += 1;
      }
    });
  }
  if (dAceCount > 0 && dScore > 21) {
    dScore = 0;
    dHand.forEach(function (num, i, arr) {
      if (
        num.includes("2") ||
        num.includes("3") ||
        num.includes("4") ||
        num.includes("5") ||
        num.includes("6") ||
        num.includes("7") ||
        num.includes("8") ||
        num.includes("9") ||
        num.includes("10")
      ) {
        dScore += Number(dHand[i]["0"]);
      } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
        dScore += 10;
      } else if (num.includes("A")) {
        dScore += 1;
      }
      if ((i = 0)) {
      }
    });
  }
  playerScore.textContent = p1Score;
  dealerScore.textContent = dScore;
}

//hide buttons after each round
function hidebuttons(messageDOM) {
  btnStand.classList.add("hidden");
  btnHit.classList.add("hidden");
  btnDouble.classList.add("hidden");
  btnPlayAgain.classList.remove("hidden");
  btnPlayAgain.textContent = `${messageDOM} ⟳`;
}

//insurance feature
function insuranceCalc() {
  if (dHand[1]["0"] == "10" && isInsurance == true) {
    wallet += (insuranceBet * 2) / 1;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "J" && isInsurance == true) {
    wallet += (insuranceBet * 2) / 1;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "Q" && isInsurance == true) {
    wallet += (insuranceBet * 2) / 1;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "K" && isInsurance == true) {
    wallet += (insuranceBet * 2) / 1;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "2" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "3" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "4" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "5" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "6" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "7" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "8" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "9" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dHand[1]["0"] == "A" && isInsurance == true) {
    wallet -= insuranceBet;
    wallet_wallet.textContent = `$ ${wallet}`;
  }
  console.log(insuranceBet);
}

//detect split
function checkSplit() {
  if (p1Hand[0]["0"] == p1Hand[1]["0"]) {
  }
}

//detect insurance
function checkInsurance() {
  if (dHand[0]["0"] == "A") {
    btnInsurance.classList.remove("hidden");
  }
}

//check score after player hits
function checkHit() {
  if (p1Score > 21) {
    renderDealersCards();
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  }
}

//deal function
function dealP1() {
  createDeck();
  shuffledDeck = shuffleDeck(deck);
  let card1 = shuffledDeck.pop();
  p1Hand.push(card1);
  let card2 = shuffledDeck.pop();
  dHand.push(card2);
  let card3 = shuffledDeck.pop();
  p1Hand.push(card3);
  let card4 = shuffledDeck.pop();
  dHand.push(card4);
  calcScore();
  checkSplit();
  checkInsurance();
  btnHit.classList.remove("hidden");
  btnStand.classList.remove("hidden");
  btnDeal.classList.add("hidden");
  dealerScore.classList.remove("hidden");
  playerScore.classList.remove("hidden");
  cardsInDeck.classList.remove("hidden");
  true_Count.classList.remove("hidden");
  running_Count.classList.remove("hidden");
  btnDouble.classList.remove("hidden");
  btnProMode.classList.remove("hidden");
  cardsInDeck.textContent = shuffledDeck.length;
  renderPlayersCards();
  renderDealersDrawCards();
  wallet_wallet.textContent = `$ ${wallet}`;
  betAmount.textContent = `$ ${bet}`;
}

//Player Hit function
function Hit() {
  let card = shuffledDeck.pop();
  p1Hand.push(card);
  calcScore3();
  cardsInDeck.textContent = shuffledDeck.length;
  renderPlayersCards();
  checkHit();
  btnDouble.classList.add("hidden");
  btnInsurance.classList.add("hidden");
}

//Player Stand Function
function Stand() {
  renderDealersCards();
  checkWinner();
  if (isInsurance == true) {
    insuranceCalc();
  }
  btnInsurance.classList.add("hidden");
}

//Play Again Button after each round
function playAgain() {
  keepRunningCount();
  p1Score = 0;
  dScore = 0;
  p1Hand = [];
  dHand = [];
  p1AceCount = 0;
  dAceCount = 0;
  bet = betInit;
  isInsurance = false;
  insuranceBet = 0;
  insuranceBetAmount.textContent = `${insuranceBet}`;
  renderClearTable(seeCards);
  renderClearTable(dealersCards);
  let card1 = shuffledDeck.pop();
  p1Hand.push(card1);
  let card2 = shuffledDeck.pop();
  dHand.push(card2);
  let card3 = shuffledDeck.pop();
  p1Hand.push(card3);
  let card4 = shuffledDeck.pop();
  dHand.push(card4);
  calcScore();
  checkSplit();
  btnHit.classList.remove("hidden");
  btnStand.classList.remove("hidden");
  btnDouble.classList.remove("hidden");
  btnPlayAgain.classList.add("hidden");
  insuranceBetAmount.classList.add("hidden");
  cardsInDeck.textContent = shuffledDeck.length;
  renderPlayersCards();
  renderDealersDrawCards();
  theTrueCount();
  checkSplit();
  checkInsurance();
  btnDeal.classList.add("hidden");
}

//Double down feature
function Double() {
  bet = bet * 2;
  let card1 = shuffledDeck.pop();
  p1Hand.push(card1);
  renderPlayersCards();
  Stand();
  btnInsurance.classList.add("hidden");
}

//check winner function
function checkWinner() {
  calcScore3();
  if (dScore < 17 && dHand.length >= 2) {
    dealerHit();
    calcScore3();
  } else if (p1Score > 21) {
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21 && p1Score == 21) {
    let messageDOM = `Push`;
    hidebuttons(messageDOM);
    wallet += 0;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (p1Score == 21 && p1Hand.length == 2 && dScore !== 21) {
    let messageDOM = `🎉 BlackJack!`;
    hidebuttons(messageDOM);
    wallet = wallet + bet * 1.5;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21) {
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore > 21) {
    let messageDOM = `Dealer Bust`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1Score && dScore >= 17) {
    let messageDOM = `Push`;
    hidebuttons(messageDOM);
    wallet += 0;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore < 21 && dScore >= 17 && dScore > p1Score) {
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1Score && dScore == 17) {
    dealerHit();
  } else if (
    p1Score < 21 &&
    dScore >= 17 &&
    p1Score > dScore &&
    dHand.length >= 2
  ) {
    let messageDOM = `Player Wins`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (p1Score == 21 && p1Hand.length > 2) {
    let messageDOM = `Player Wins!`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  }
}

//Dealer Hit function
function dealerHit() {
  let card = shuffledDeck.pop();
  dHand.push(card);
  renderDealersCards();
  calcScore3();
  checkWinner();
  cardsInDeck.textContent = shuffledDeck.length;
}

//proMode function
function proMode() {
  cardsInDeck.classList.toggle("hidden");
  running_Count.classList.toggle("hidden");
  true_Count.classList.toggle("hidden");
}

//promMode button event listener
btnProMode.addEventListener("click", function (e) {
  proMode();
});

//runningCount Function
function keepRunningCount() {
  dHand.forEach(function (num, i, arr) {
    if (
      num.includes("2") ||
      num.includes("3") ||
      num.includes("4") ||
      num.includes("5") ||
      num.includes("6")
    ) {
      runningCount += 1;
    } else if (num.includes("7") || num.includes("8") || num.includes("9")) {
      runningCount += 0;
    } else if (
      num.includes("10") ||
      num.includes("J") ||
      num.includes("Q") ||
      num.includes("K") ||
      num.includes("A")
    ) {
      runningCount -= 1;
    }
  });
  p1Hand.forEach(function (num, i, arr) {
    if (
      num.includes("2") ||
      num.includes("3") ||
      num.includes("4") ||
      num.includes("5") ||
      num.includes("6")
    ) {
      runningCount += 1;
    } else if (num.includes("7") || num.includes("8") || num.includes("9")) {
      runningCount += 0;
    } else if (
      num.includes("10") ||
      num.includes("J") ||
      num.includes("Q") ||
      num.includes("K") ||
      num.includes("A")
    ) {
      runningCount -= 1;
    }
  });
  running_Count.textContent = runningCount;
}
