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

//DOM element for split feature
const userHand1 = document.querySelector(".userHand1");
const userHandSplit = document.querySelector(".userHandSplit");
const btnSplit = document.querySelector(".btnSplit");
const btnSplitHit1 = document.querySelector(".btnSplitHit1");
const btnSplitDouble1 = document.querySelector(".btnSplitDouble1");
const btnSplitStand1 = document.querySelector(".btnSplitStand1");
const btnSplitHit2 = document.querySelector(".btnSplitHit2");
const btnSplitDouble2 = document.querySelector(".btnSplitDouble2");
const btnSplitStand2 = document.querySelector(".btnSplitStand2");
const playerSplitScore = document.querySelector(".playerSplitScore");
const btnSplitp1HandMsg = document.querySelector(".splitp1HandMsg");
const btnSplitp1SplitHandMsg = document.querySelector(".splitp1SplitHandMsg");

//variable declaration
let shuffledDeck = [];
// shuffledDeck = shuffleDeck(deck);
// console.log(shuffledDeck);

//deal cards to player's hand
p1Hand = [
  // ["A", "clubs"],
  // ["K", "clubs"],
];

dHand = [];

p1HandSplit = [];

let wallet;
let bet;
let insuranceBet;
let isInsurance;

// console.log(p1Hand);
// console.log(dHand);

//calculate the score

// let totalCards = shuffledDeck.length;
// let numberOfDecksRemaining = totalCards / 52;
// let trueCount = runningCount / numberOfDecksRemaining;

let p1Score = 0;
let dScore = 0;
let p1SplitScore = 0;

let runningCount = 0;
let trueCount = 0;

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
  // e.preventDeafult;
  const inputEl = document.querySelector("input");
  console.log(inputEl, inputEl.value, "input");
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

window.addEventListener("keypress", function (e) {
  if (e.key === "s") {
    Stand();
  }
});

//insurance button
btnInsurance.addEventListener("click", function (e) {
  // e.preventDefault();
  insuranceInput.classList.toggle("hidden");
  insuranceInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      insuranceBet = Number(insuranceInput.value);
      btnInsurance.classList.add("hidden");
      insuranceInput.classList.add("hidden");
      insuranceBetAmount.classList.remove("hidden");
      insuranceBetAmount.textContent = `${insuranceBet}`;
      isInsurance = true;
      console.log(isInsurance);
      console.log(insuranceBet);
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

// createDeck();

// console.log(deck);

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

// let arr = [1, 2, 3, 4, 5];
// arr = shuffleDeck(arr);
// console.log(arr);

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
    console.log(card);
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card}.png`);
    // console.log(image1.src);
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
    console.log(card1);
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card1}.png`);
    if (i == 1) {
      image1.setAttribute("src", `./Cards/black_joker.png`);
    }
    // console.log(image1.src);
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
    // console.log(card1);
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card1}.png`);
    // console.log(image1.src);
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
      // console.log(true);

      p1Score += Number(p1Hand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      p1Score += 10;
    } else if (num.includes("A")) {
      p1Score += 11;
    } else if (p1Hand[i]["0"] == p1Hand[i - 1]["0"]) {
      console.log("split");
    }
  });
  // p1Hand.forEach(function (num, i, arr) {
  //   if (
  //     num.includes("2") ||
  //     num.includes("3") ||
  //     num.includes("4") ||
  //     num.includes("5") ||
  //     num.includes("6")
  //   ) {
  //     runningCount += 1;
  //   } else if (num.includes("7") || num.includes("8") || num.includes("9")) {
  //     runningCount += 0;
  //   } else if (
  //     num.includes("10") ||
  //     num.includes("J") ||
  //     num.includes("Q") ||
  //     num.includes("K") ||
  //     num.includes("A")
  //   ) {
  //     runningCount -= 1;
  //   }
  // });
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
      // console.log(true);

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
    // }
    // for (let i = 0; i < 1; i++) {
    //   if (
    //     dHand[0].includes("2") ||
    //     dHand[0].includes("3") ||
    //     dHand[0].includes("4") ||
    //     dHand[0].includes("5") ||
    //     dHand[0].includes("6")
    //   ) {
    //     runningCount += 1;
    //   } else if (
    //     dHand[0].includes("7") ||
    //     dHand[0].includes("8") ||
    //     dHand[0].includes("9")
    //   ) {
    //     runningCount += 0;
    //   } else if (
    //     dHand[0].includes("10") ||
    //     dHand[0].includes("J") ||
    //     dHand[0].includes("Q") ||
    //     dHand[0].includes("K") ||
    //     dHand[0].includes("A")
    //   ) {
    //     runningCount -= 1;
    //   }
  }
  // console.log(p1Score);
  // console.log(dScore);
  playerScore.textContent = p1Score;
  dealerScore.textContent = dScore;
  running_Count.textContent = runningCount;
}

//Calculate running count, dealers score, and players score after hit or stand or double
function calcScore2() {
  p1Score = 0;
  p1AceCount = 0;
  // runningCount = 0;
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
      // console.log(true);

      p1Score += Number(p1Hand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      p1Score += 10;
    } else if (num.includes("A")) {
      p1Score += 11;
      p1AceCount++;
      console.log(p1AceCount);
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
      // console.log(true);

      dScore += Number(dHand[i]["0"]);
    } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
      dScore += 10;
    } else if (num.includes("A")) {
      dScore += 11;
      dAceCount++;
      console.log(dAceCount);
    }
  });
  p1HandSplit.forEach(function (num, i, arr) {
    if (isSplit == true) {
      p1SplitScore = 0;
      p1SplitAceCount = 0;
      p1HandSplit.forEach(function (num, i, arr) {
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
          // console.log(true);

          p1SplitScore += Number(p1HandSplit[i]["0"]);
        } else if (
          num.includes("J") ||
          num.includes("Q") ||
          num.includes("K")
        ) {
          p1SplitScore += 10;
        } else if (num.includes("A")) {
          p1SplitScore += 11;
          p1SplitAceCount++;
          console.log(p1SplitAceCount);
        }
        playerSplitScore.textContent = p1SplitScore;
      });
    }
  });
  playerScore.textContent = p1Score;

  dealerScore.textContent = dScore;
}

//calculate score with ace as either 1 or 11
function calcScore3() {
  calcScore2();
  // p1Score = 0;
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
        // console.log(true);

        p1Score += Number(p1Hand[i]["0"]);
      } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
        p1Score += 10;
      } else if (num.includes("A")) {
        p1Score += 1;
      }
    });
  }
  // dScore = 0;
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
        // console.log(true);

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
  if (isSplit == true && p1SplitAceCount > 0 && p1SplitScore > 21) {
    p1SplitScore = 0;
    p1HandSplit.forEach(function (num, i, arr) {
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
        // console.log(true);

        p1SplitScore += Number(p1HandSplit[i]["0"]);
      } else if (num.includes("J") || num.includes("Q") || num.includes("K")) {
        p1SplitScore += 10;
      } else if (num.includes("A")) {
        p1SplitScore += 1;
      }
      if ((i = 0)) {
      }
    });
  }
  playerScore.textContent = p1Score;
  dealerScore.textContent = dScore;
  playerSplitScore.textContent = p1SplitScore;
  running_Count.textContent = runningCount;
  console.log(dScore);
}

//hide buttons after each round
function hidebuttons() {
  btnStand.classList.add("hidden");
  btnHit.classList.add("hidden");
  btnDouble.classList.add("hidden");
  btnPlayAgain.classList.remove("hidden");
  btnPlayAgain.textContent = `${messageDOM} ⟳`;
  if (isSplit == true && isBust1 == true) {
    btnPlayAgain.textContent = `${Bust} 
    \n\ & ${messageDOM2} ⟳`;
  } else if ((isSplit == true) & (isBust2 == true)) {
    btnPlayAgain.textContent = `${messageDOM1} 
    \n\ & ${Bust} ⟳`;
  } else if (isSplit == true) {
    btnPlayAgain.textContent = `${messageDOM1} 
    \n\ & ${messageDOM2} ⟳`;
  }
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
}

//detect insurance
function checkInsurance() {
  if (dHand[0]["0"] == "A") {
    console.log("insurance");
    btnInsurance.classList.remove("hidden");
  }
}

//check score after player hits
function checkHit() {
  if (p1Score > 21) {
    renderDealersCards();
    console.log(`Player Bust!`);
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  }
}

//initial deal function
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
  console.log(p1Hand);
  console.log(dHand);
  calcScore();
  checkSplit();
  checkInsurance();
  // checkWinner();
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

// dealP1();

// console.log(p1Hand.length);
// console.log(typeof p1Score);
// console.log(p1Score);
// console.log(dScore);

//Player Hit function
function Hit() {
  let card = shuffledDeck.pop();
  p1Hand.push(card);
  calcScore3();
  // console.log(deck);
  // console.log(shuffledDeck);
  console.log(p1Hand);
  console.log(dHand);
  console.log(p1Score);
  console.log(dScore);
  cardsInDeck.textContent = shuffledDeck.length;
  renderPlayersCards();
  checkHit();
  btnDouble.classList.add("hidden");
  btnInsurance.classList.add("hidden");
}

// setTimeout(Hit, 2000);

// console.log(p1Hand);
// console.log(dHand);
// console.log(p1Score);
// console.log(dScore);

//Player Stand Function
function Stand() {
  // renderDealersDrawCards();
  renderDealersCards();
  // calcScore3();
  checkWinner();
  if (isInsurance == true) {
    insuranceCalc();
  }
  btnInsurance.classList.add("hidden");
  // if (dScore < 17) {
  //   let card = shuffledDeck.pop();
  //   dHand.push(card);
  //   calcScore3();
  //   checkWinner();
  //   console.log(p1Hand);
  //   console.log(dHand);
  //   console.log(dScore);
  //   cardsInDeck.textContent = shuffledDeck.length;
  //   renderDealersCards();
  // }
  // if (dScore < 17 && dScore < 21) {
  //   calcScore3();
  //   let card = shuffledDeck.pop();
  //   dHand.push(card);
  //   checkWinner();
  //   console.log(p1Hand);
  //   console.log(dHand);
  //   console.log(dScore);
  //   cardsInDeck.textContent = shuffledDeck.length;
  //   renderDealersCards();
  // }
  // if (dScore == p1Score) {
  //   console.log(`Push`);
  //   let messageDOM = `Push`;
  //   hidebuttons(messageDOM);
  // }
  // if (dScore > p1Score && dScore <= 21) {
  //   console.log(`Dealer Wins`);
  //   let messageDOM = `Dealer Wins`;
  //   hidebuttons(messageDOM);
  // }
  // if (p1Score > dScore && dScore <= 21 && dScore >= 17) {
  //   console.log(`Player Wins`);
  //   let messageDOM = `Player Wins`;
  //   hidebuttons(messageDOM);
  // }
  // if (p1Score > dScore && dScore <= 21 && dScore <= 17) {
  //   dealerHit();
  //   calcScore3();
  // }
  // if (p1Score > dScore && dScore <= 21 && dScore == 16) {
  //   dealerHit();
  //   calcScore3();
  // }
  // if (dScore == 17) {
  // }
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
  bet = Number(betAmount.value);
  isInsurance = false;
  insuranceBet = 0;
  insuranceBetAmount.textContent = `${insuranceBet}`;
  renderClearTable(seeCards);
  renderClearTable(dealersCards);
  //render clear split bust
  renderClearTable(userHand1);
  renderClearTable(userHandSplit);
  ////////////////////
  let card1 = shuffledDeck.pop();
  p1Hand.push(card1);
  let card2 = shuffledDeck.pop();
  dHand.push(card2);
  let card3 = shuffledDeck.pop();
  p1Hand.push(card3);
  let card4 = shuffledDeck.pop();
  dHand.push(card4);
  calcScore();
  btnHit.classList.remove("hidden");
  btnStand.classList.remove("hidden");
  btnDouble.classList.remove("hidden");
  btnPlayAgain.classList.add("hidden");
  insuranceBetAmount.classList.add("hidden");
  cardsInDeck.textContent = shuffledDeck.length;
  renderPlayersCards();
  renderDealersDrawCards();
  theTrueCount();
  //hide split button after play again
  btnSplit.classList.add("hidden");
  ////////
  checkSplit();
  checkInsurance();
  btnDeal.classList.add("hidden");
  isBust1 = false;
  isBust2 = false;
  isSplit = false;
  isStand1 = false;
  isStand2 = false;
  isDouble1 = false;
  isDouble2 = false;
  messageDOM = "";
  messageDOM1 = "";
  messageDOM2 = "";
  btnSplitp1HandMsg.classList.add("hidden");
  btnSplitp1SplitHandMsg.classList.add("hidden");
  p1HandSplit = [];
  playerScore.style.top = "65%";
  playerScore.style.left = "30%";
  playerSplitScore.classList.add("hidden");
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
    console.log(`Player Bust!`);
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21 && p1Score == 21) {
    console.log(`Push`);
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
    console.log(`Dealer Wins`);
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore > 21) {
    console.log(`Dealer Bust`);
    let messageDOM = `Dealer Bust`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1Score && dScore >= 17) {
    console.log(`Push`);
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
  // console.log(deck);
  // console.log(shuffledDeck);
  console.log(p1Hand);
  console.log(dHand);
  console.log(p1Score);
  console.log(dScore);
  cardsInDeck.textContent = shuffledDeck.length;
}

//promode function
function proMode() {
  cardsInDeck.classList.toggle("hidden");
  running_Count.classList.toggle("hidden");
  true_Count.classList.toggle("hidden");
}

//promode button event listener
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
  if (isSplit == true) {
    p1HandSplit.forEach(function (num, i, arr) {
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
  }
}

//detect split
function checkSplit() {
  if (p1Hand[0]["0"] == p1Hand[1]["0"]) {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "A" && p1Hand[1]["0"] == "K") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "A" && p1Hand[1]["0"] == "Q") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "A" && p1Hand[1]["0"] == "J") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "A" && p1Hand[1]["0"] == "10") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "K" && p1Hand[1]["0"] == "A") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "K" && p1Hand[1]["0"] == "Q") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "K" && p1Hand[1]["0"] == "J") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "K" && p1Hand[1]["0"] == "10") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "Q" && p1Hand[1]["0"] == "A") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "Q" && p1Hand[1]["0"] == "K") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "Q" && p1Hand[1]["0"] == "J") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "Q" && p1Hand[1]["0"] == "10") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "J" && p1Hand[1]["0"] == "A") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "J" && p1Hand[1]["0"] == "K") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "J" && p1Hand[1]["0"] == "Q") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "J" && p1Hand[1]["0"] == "10") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "10" && p1Hand[1]["0"] == "A") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "10" && p1Hand[1]["0"] == "K") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "10" && p1Hand[1]["0"] == "Q") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
  if (p1Hand[0]["0"] == "10" && p1Hand[1]["0"] == "J") {
    console.log("split");
    btnSplit.classList.remove("hidden");
  }
}

let isSplit;

//split function
function split() {
  let card = p1Hand.pop();
  p1HandSplit.push(card);
  isSplit = true;
  calcScore3();
}

//split re-render player cards
function splitRender1() {
  p1Hand.forEach(function (num, i, arr) {
    let card = `${num[0]}_of_${num[1]}`;
    console.log(card);
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card}.png`);
    // console.log(image1.src);
    userHand1.appendChild(image1);
    if (i % 2 == 0) {
      image1.style.transform = `translateX(${25 * i}%) translateY(-${25 * i}%)`;
    } else if (i % 2 !== 0) {
      image1.style.transform = `translateX(${25 * i}%) translateY(-${25 * i}%)`;
    }
  });
}

function splitRender2() {
  p1HandSplit.forEach(function (num, i, arr) {
    let card = `${num[0]}_of_${num[1]}`;
    console.log(card);
    const image1 = document.createElement("img");
    image1.setAttribute("src", `./Cards/${card}.png`);
    // console.log(image1.src);
    userHandSplit.appendChild(image1);
    if (i % 2 == 0) {
      image1.style.transform = `translateX(${25 * i}%) translateY(-${25 * i}%)`;
    } else if (i % 2 !== 0) {
      image1.style.transform = `translateX(${25 * i}%) translateY(-${25 * i}%)`;
    }
  });
}

function splitButtonsRender1() {
  btnSplitHit1.classList.remove("hidden");
  btnSplitDouble1.classList.remove("hidden");
  btnSplitStand1.classList.remove("hidden");
}

function splitButtonsRender2() {
  btnSplitHit2.classList.remove("hidden");
  btnSplitDouble2.classList.remove("hidden");
  btnSplitStand2.classList.remove("hidden");
}

function splitHit1() {
  let card = shuffledDeck.pop();
  p1Hand.push(card);
  splitRender1();
  calcScore3();
  checkSplitp1HandHit();
}
function splitHit2() {
  let card = shuffledDeck.pop();
  p1HandSplit.push(card);
  splitRender2();
  calcScore3();
  checkSplitp1HandSplitHit();
}

let isStand1;
let isStand2;

let isBust1;
let isBust2;

function splitStand1() {
  btnSplitHit1.classList.add("hidden");
  btnSplitDouble1.classList.add("hidden");
  btnSplitStand1.classList.add("hidden");
  isStand2 = true;
  // if (isStand1 == true && isBust2 == true) {
  //   checkWinner();
  //   console.log("p1Hand");
  // }
  if (isStand1 == true && isStand2 == true) {
    renderDealersDrawCards();
    renderDealersCards();
    checkSplitWinner();
    checkSplitHandWinner();
    // checkWinner();
  } else if (isBust1 == true && isStand2 == true) {
    checkSplitHandWinner();
  }
  // else {
  // }
}

function splitStand2() {
  btnSplitHit2.classList.add("hidden");
  btnSplitDouble2.classList.add("hidden");
  btnSplitStand2.classList.add("hidden");
  isStand1 = true;
  // if (isStand2 == true && isBust1 == true) {
  //   checkSplitHandWinner();
  //   console.log("splitHand");
  // }
  if (isStand1 == true && isStand2 == true) {
    renderDealersDrawCards();
    renderDealersCards();
    // checkWinner();
    checkSplitWinner();
    checkSplitHandWinner();
  } else if (isBust2 == true && isStand1 == true) {
    checkSplitWinner();
  }
  // else {
  // }
}

function checkSplitp1HandHit() {
  if (p1Score > 21) {
    btnSplitHit2.classList.add("hidden");
    btnSplitDouble2.classList.add("hidden");
    btnSplitStand2.classList.add("hidden");
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
    btnSplitp1HandMsg.classList.remove("hidden");
    btnSplitp1HandMsg.textContent = `Bust`;
    messageDOM1 = `Bust`;
    isBust1 = true;
  }
  if (isBust1 == true && isBust2 == true) {
    renderDealersCards();
    btnPlayAgain.classList.remove("hidden");
    btnPlayAgain.textContent = `Play Again ⟳`;
  }
}

function checkSplitp1HandSplitHit() {
  if (p1SplitScore > 21) {
    btnSplitHit1.classList.add("hidden");
    btnSplitDouble1.classList.add("hidden");
    btnSplitStand1.classList.add("hidden");
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
    btnSplitp1SplitHandMsg.classList.remove("hidden");
    btnSplitp1SplitHandMsg.textContent = `Bust`;
    messageDOM2 = `Bust`;
    isBust2 = true;
  }
  if (isBust1 == true && isBust2 == true) {
    renderDealersCards();
    btnPlayAgain.classList.remove("hidden");
    btnPlayAgain.textContent = `Play Again ⟳`;
  }
}

let isDouble1;

function splitDouble1() {
  bet = betInit * 2;
  let card1 = shuffledDeck.pop();
  p1Hand.push(card1);
  splitRender1();
  btnSplitHit2.classList.add("hidden");
  btnSplitDouble2.classList.add("hidden");
  btnSplitStand2.classList.add("hidden");
  isDouble1 = true;

  if (isBust1 == true || isStand1 == true) {
    checkSplitWinner();
  }
  if (isDouble1 == true && isDouble2 == true) {
    checkWinner();
  }
}

let isDouble2;
function splitDouble2() {
  bet = betInit * 2;
  let card1 = shuffledDeck.pop();
  p1HandSplit.push(card1);
  splitRender2();
  btnSplitHit1.classList.add("hidden");
  btnSplitDouble1.classList.add("hidden");
  btnSplitStand1.classList.add("hidden");
  isDouble2 = true;

  if (isBust2 == true || isStand2 == true) {
    checkSplitHandWinner();
  }
  if (isDouble1 == true && isDouble2 == true) {
    checkWinner();
  }
}

btnSplit.addEventListener("click", function () {
  split();
  btnHit.classList.add("hidden");
  btnStand.classList.add("hidden");
  btnDouble.classList.add("hidden");
  renderClearTable(seeCards);
  console.log(p1Hand);
  console.log(p1HandSplit);
  splitRender1();
  splitRender2();
  playerSplitScore.classList.remove("hidden");
  playerScore.style.left = "20%";
  playerScore.style.top = "70%";
  btnSplit.classList.add("hidden");
  splitButtonsRender1();
  splitButtonsRender2();
});

btnSplitHit1.addEventListener("click", function () {
  splitHit2();
});
btnSplitStand1.addEventListener("click", function () {
  splitStand1();
});
btnSplitDouble1.addEventListener("click", function () {
  splitDouble2();
});
btnSplitHit2.addEventListener("click", function () {
  splitHit1();
});
btnSplitStand2.addEventListener("click", function () {
  splitStand2();
});
btnSplitDouble2.addEventListener("click", function () {
  splitDouble1();
});

//check split winner function
function checkSplitWinner() {
  calcScore3();
  if (dScore < 17 && dHand.length >= 2) {
    dealerHit();
    calcScore3();
  } else if (p1Score > 21) {
    console.log(`Player Bust!`);
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21 && p1Score == 21) {
    console.log(`Push`);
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
    console.log(`Dealer Wins`);
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore > 21) {
    console.log(`Dealer Bust`);
    let messageDOM = `Dealer Bust`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1Score && dScore >= 17) {
    console.log(`Push`);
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

function checkSplitHandWinner() {
  calcScore3();
  //////////split hand////////
  if (dScore < 17 && dHand.length >= 2) {
    dealerHit();
    calcScore3();
  } else if (p1SplitScore > 21) {
    console.log(`Player Bust!`);
    let messageDOM = `Player Bust!`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21 && p1SplitScore == 21) {
    console.log(`Push`);
    let messageDOM = `Push`;
    hidebuttons(messageDOM);
    wallet += 0;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (p1SplitScore == 21 && p1HandSplit.length == 2 && dScore !== 21) {
    let messageDOM = `🎉 BlackJack!`;
    hidebuttons(messageDOM);
    wallet = wallet + bet * 1.5;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == 21) {
    console.log(`Dealer Wins`);
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore > 21) {
    console.log(`Dealer Bust`);
    let messageDOM = `Dealer Bust`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1SplitScore && dScore >= 17) {
    console.log(`Push`);
    let messageDOM = `Push`;
    hidebuttons(messageDOM);
    wallet += 0;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore < 21 && dScore >= 17 && dScore > p1SplitScore) {
    let messageDOM = `Dealer Wins`;
    hidebuttons(messageDOM);
    wallet -= bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (dScore == p1SplitScore && dScore == 17) {
    dealerHit();
  } else if (
    p1SplitScore < 21 &&
    dScore >= 17 &&
    p1SplitScore > dScore &&
    dHand.length >= 2
  ) {
    let messageDOM = `Player Wins`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  } else if (p1SplitScore == 21 && p1Hand.length > 2) {
    let messageDOM = `Player Wins!`;
    hidebuttons(messageDOM);
    wallet += bet;
    wallet_wallet.textContent = `$ ${wallet}`;
  }
}

// split mode
// detect split
// display split button
// push 1 card to a new hand
// re-render each card to a new hand
// each hand will require a new set of buttons and new functions and splitBet variable
// splitStand function, splitHit function, splitDouble function, splitcalcScore function, splitKeepRunningCount function
// array of arrays?
// each hand runs until player chooses stand
// splitCheckWinner function
//splitPlayAgain function
