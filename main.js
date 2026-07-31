const Section1 = document.querySelector("#Section1");
const Section2 = document.querySelector("#Section2");
const Section3 = document.querySelector("#Section3");
const TheOpening = document.querySelector("#TheOpening");

const Page1 = document.querySelector("#Page1");
const Page2 = document.querySelector("#Page2");
const Page3 = document.querySelector("#Page3");
const OpeningPage = document.querySelector("#Page4");

const TheClickableBox = document.getElementById("ElX");
const BoxText = TheClickableBox.querySelector("#ElXText");
const ScoreArea = document.getElementById("Score");
const GoalText = document.getElementById("GoalText");
const StartScreen = document.querySelectorAll("#GameInfoHolder");
const Survival = document.getElementById("Survival");
const Retry = document.getElementById("Retry");
const EndScreen = document.getElementById("endScreen");
const HP = document.getElementById("health");
const InfoPanel = document.getElementById("infoPanel");
const UsefulInfo = document.getElementById("UsefulInfo");

const Body = document.querySelector("body");
const Heading = document.getElementById("Heading");
const ToWhite = document.getElementsByClassName("Whiten");
const QuizArea = document.getElementsByClassName("Quiz");
const GameArea = document.getElementById("game");

const Correct = new Audio("Audio/Correct.mp3");
const WrongMP3Tbl = [
	new Audio("Audio/Wrong.mp3"),
	new Audio("Audio/VineBoom.mp3"),
];
const GameAudioTbl = [
	new Audio("Audio/ClickedOnImgRight.mp3"),
	new Audio("Audio/ClickedOnImgWrong.mp3"),
	new Audio("Audio/ScoreIncrease.wav"),
	new Audio("Audio/ScoreDeduction.mp3"),
];
const RandSymbol = {
	NormalSymbols: [
		'+', '-', 'x', '/',
	], //75% Chance
	
	Exponents: [
		"^", "log",
	], //25% Chance
};
var QnNum = 0; let isShowing = false; let isRunning = false;
let SelectedPlace = 0; let RandomSymbol = '+'; let RandomNum = 0;
var IsGood = true; let GameClock; let GameStarted = false;
let Disappear; let Time = 0; let DeductionInt; let DeductTick = 5000; let Highscore = 100; let LongestTime = 0;

let ScoreTable = {
	PlrScore: {
		Constant: 100,
	}
};
let Score = ScoreTable.PlrScore.Constant; let Timer = 5500; let Tickrate = 2000; let PlrHealth = 5;

const QnTable = [
	[
		{Question: "Solve 2x - 5 = 4", Answer: "x = 4.5", Option1: "x = 3.5", Option2: "x = 5.5", Option3: "x = x"},
		{Question: "Multiply the 1x2 Matrix A{5 4} with the 2x1 Matrix B{2 3}", Answer: "AB = [22]", Option1: "AB = [20]", Option2: "AB = [10]", Option3: "AB = [24]"},
		{Question: "Find the magnitude of Vector A{3, 7, 5}", Answer: "√83", Option1: "√81", Option2: "√85", Option3: "2"},
		{Question: "Solve the simultaneous equation: 3x - 4y = 3 | x + 2y = -2", Answer: "x = -1/5 | y = -9/10", Option1: "x = -1/4 | y = -9/11", Option2: "what?", Option3: "x = -2/5 | y = -1"},
		{Question: "Find the angle between u(4,−2,1) and v(−1,3,5), correct to 1d.p", Answer: "100.6", Option1: "98.2", Option2: "101.4", Option3: "0.67"},
	],
	
	[
		{Question: "Find the values of x in the function: f(x) = x^2 - 5x + 4", Answer: "x = 1, x = 4",  Option1: "x = 2, x = 3", Option2: "x = 3, x = 4", Option3: "x = -1, x = 4"},
		{Question: "Factorise f(x) = x^3 - 4x^2 - 7x + 10", Answer: "(x - 1)(x - 5)(x + 2) = 0", Option1: "(x + 1)(2x - 5)(3x + 2) = 0", Option2: "(x - 1)(x + 15)(2x + 2) = 0", Option3: "(99x - 1)(99x - 5)(99x + 2) = 0"},
		{Question: "Solve 30x^3 + 61x^2 - 39x - 10 = 0, where one of its roots are: x = -1/5", Answer: "x = -1/5, x = 2/3, x = -5/2", Option1: "x = -1/2, x = 2/4, x = -5/3", Option2: "x = -2/5, x = 1/3, x = -3/2", Option3: "x = 1, x = 2, x = -5"},
		{Question: "Find the real roots to the function: f(x) = x^4 - 1", Answer: "x = 1, x = -1", Option1: "No real roots", Option2: "x = i, x = -i", Option3: "x = 2, x = -2"},
		{Question: "How many roots would the function f(x) = x^67 - 13x^41 + 4 have?", Answer: "67", Option1: "41", Option2: "66", Option3: "0"},
	],
	
	[
		{Question: "Solve ∫2x^3 - 4x dx.", Answer: "(x^4)/2 - 2x^2 + C", Option1: "I give up. + C", Option2: "(x^4)/2 - 2x^2", Option3: "(x^4)/2 + 2x^2 + C"},
		{Question: "Find the change of rate of the function f(x) = 4x^5 - 7x^3 + 9x - 1 at x = 3, if possible.", Answer: "f'(x) = 1440", Option1: "f'(x) = 1000 + C", Option2: "f'(x) = 1400", Option3: "F(x) = 1440"},
		{Question: "Let the function f(x) = 2x^2 - 3x + 4. Find F(x)", Answer: "F(x) = (2x^3)/3 - (3x^2)/2 + 4x + C", Option1: "f'(x) = (2x^3)/3 + (3x^2)/2 + 4x + C", Option2: "F(x) = (2x^3)/3 + (3x^2)/2 + 4x", Option3: "F(x) = (2x^3)/3 * (3x^2)/2 + 4x - C"},
		{Question: "Solve d/dx[(x^67 - 41x)^2]", Answer: "2(x^67 − 41x)(67x^66 − 41)", Option1: "2(x^66 − 41x)(66x^67 + 41)", Option2: "(x^67 − 41x)(67x^66 − 41) + C", Option3: "2(x^41 + 67x)(67x^41 + 66)"},
		{Question: "Solve d/dx[1]", Answer: "0", Option1: "1", Option2: "-1", Option3: "x"},
	],
];

function HideGameMenu() {
	for (const Element of StartScreen) {
		Element.style.display = "none";
	}
	TheClickableBox.style.display = "flex";
	GameArea.style.display = "block";
	EndScreen.style.display = "none";
	InfoPanel.style.display = "none";
}


function hideall() {
	Page1.style.display = "none";
	Page2.style.display = "none";
	Page3.style.display = "none";
	OpeningPage.style.display = "none";
	Page1.classList.remove('animate-Slide');
	Page2.classList.remove('animate-Slide');
	Page3.classList.remove('animate-Slide');
	OpeningPage.classList.remove('animate-Slide');
}

function GotRight() {
	let Quizplace = QuizArea[SelectedPlace].querySelector(".Map");
	Quizplace.style.backgroundColor = "green";
	Correct.play();
	setTimeout(function() {
		Quizplace.style.backgroundColor = "white";
	}, 1000);
	Quiz(SelectedPlace);
}

function RunClock() {
	GameClock = setInterval(function() {
		if (GameStarted) {
			Time++;
			if (Time > LongestTime) {
				LongestTime = Time;
			}
			
			ScoreArea.innerHTML = `Score: ${Score} | Highscore: ${Highscore} | Time: ${Time} | Longest Survived: ${LongestTime}`;
			HP.innerHTML = `HP: ${PlrHealth}`;
			
			if (Time == 60) {
				Timer = 5000;
				Tickrate = 1500;
			}
			else if(Time == 120) {
				Timer = 4000;
				Tickrate = 1200;
			}
			else if(Time == 180) {
				Timer = 3500;
				Tickrate = 1000;
			}
			else if(Time == 300) {
				Timer = 3000;
				Tickrate = 800;
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - (Score/200)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 420) {
				Timer = 2650;
				Tickrate = 720;
				DeductTick = 4000;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - (Score/150)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 600) {
				Timer = 2300;
				Tickrate = 600;
				DeductTick = 3500;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - (Score/100)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 750) {
				Timer = 2000;
				Tickrate = 530;
				DeductTick = 3000;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - (Score/90)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 900) {
				Timer = 1700;
				Tickrate = 450;
				DeductTick = 2500;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - (Score/75)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 1200) {
				Timer = 1500;
				Tickrate = 300;
				DeductTick = 2000;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - ((Score/50) + 250)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 1500) {
				Timer = 1000;
				Tickrate = 200;
				DeductTick = 1500;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - ((Score/25) + 750)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 1800) {
				Timer = 750;
				Tickrate = 150;
				DeductTick = 1000;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - ((Score/15) + 1500)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 2400) {
				Timer = 500;
				Tickrate = 150;
				DeductTick = 750;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - ((Score/10) + 3000)));
					CheckScore();
				}, DeductTick);
			}
			else if(Time == 3000) {
				Timer = 250;
				Tickrate = 100;
				DeductTick = 500;
				clearInterval(DeductionInt);
				
				DeductionInt = setInterval(function() {
					Score = Math.round((Score - ((Score/5) + 5000)));
					CheckScore();
				}, DeductTick);
			}
		}
	},1000);
}

function GotWrong() {
	let RanVal = Math.floor(Math.random() * WrongMP3Tbl.length);
	let Quizplace = QuizArea[SelectedPlace].querySelector(".Map");
	Quizplace.style.backgroundColor = "red";
	WrongMP3Tbl[RanVal].play();
	setTimeout(function() {
		Quizplace.style.backgroundColor = "white";
	}, 1000);
	Quiz(SelectedPlace);
}

function RemoveAllEventListeners(Map) {
	let Area = Map.querySelector(".MCQ").getElementsByClassName("Option");
	
	for (let i = 0; i < Area.length; i++) {
		let Button = Area[i];
		Button.removeEventListener("click", GotRight);
		Button.removeEventListener("click", GotWrong);
	}
}

function RandomGenAns(Place, Section) {
	let Map = Place.querySelector(".Map");
	let Area = Map.querySelector(".MCQ").getElementsByClassName("Option");
	let RightOption = Math.floor(Math.random() * Area.length) + 1;
	let QnNo = Math.floor(Math.random() * 5); let OtherOptions = 1;
	let RanQn = QnTable[Section][QnNo];
	let Qn = RanQn.Question; let Qntitle = Map.querySelector(".TitleSiol"); let QnText = Map.querySelector(".QnText");
	QnText.innerHTML = Qn;
	Qntitle.innerHTML = "Question " + QnNum + ":";
	RemoveAllEventListeners(Map);
	
	for (let i = 0; i < Area.length; i++) { //Set the Answer options
		if (i == RightOption) {
			let CorrectButton = Area[RightOption];
			CorrectButton.innerHTML = RanQn.Answer;
			
			CorrectButton.addEventListener("click", GotRight);
		}
		else {
			let SelectedOptionText = RanQn["Option" + OtherOptions];
			let OtherButtons = Area[i];
			OtherButtons.innerHTML = SelectedOptionText;
			
			OtherButtons.addEventListener("click", GotWrong);
			OtherOptions++;
		}
	}
}

function CheckScore() {
	if (Score < 0) {
		PlrHealth--;
		Score = 50;
	}
	if (PlrHealth <= 0) {
		clearInterval(DeductionInt);
		clearInterval(Disappear);
		clearInterval(GameClock);
		
		TheClickableBox.style.display = "none";
		
		TheClickableBox.classList.remove("Disapear");
		TheClickableBox.classList.remove("apear");
		TheClickableBox.classList.remove("Onclick");
		
		EndScreen.style.display = "block";
		GameArea.style.display = "flex";
		isRunning = false;
	}
	if (Score > Highscore) {
		Highscore = Score;
	}
}

function CheckGood(box) {
	if (IsGood) {
		box.style.backgroundColor = "#05ff33";
	}
	else {box.style.backgroundColor = "#ff0000";}
}

function SetRandPos(ElItem) {
	let Rand1 = Math.floor(Math.random() * 80) + 1; let Rand2 = Math.floor(Math.random() * 80) + 1;
	ElItem.style.top = `${Rand1}%`;
	ElItem.style.left = `${Rand2}%`;
}

function RandReward() {
	let PerChance = Math.floor(Math.random()*100) + 1;
	
	if (PerChance > 0 && PerChance < Math.max(15, Math.floor((76 - (Math.floor(Score/10000)))))) {
		RandomSymbol = RandSymbol.NormalSymbols[Math.floor(Math.random()*4)];
	}
	else {
		if (Time < 2400) {
			RandomSymbol = RandSymbol.Exponents[Math.floor(Math.random()*2)];
		}
		else {RandomSymbol = "^";}
	}
	if (RandomSymbol == 'x' || RandomSymbol == '/') {
		let SavingGrace = Math.floor(Math.random()*5) + 1;
		
		if (SavingGrace == 2 && Score < 0) {
			RandomNum = -1;
			IsGood = true;
		}
		else {
			RandomNum = Math.floor(Math.random()*4) + 2;
		}
		if (RandomSymbol == 'x') {IsGood = true;} else {IsGood = false;}
	}
	else if(RandomSymbol == "^") {
		let SqrtOrExp = Math.floor(Math.random()*100) + 1;
		if (SqrtOrExp > 0 && SqrtOrExp > 61) {
			RandomNum = 1;
			IsGood = true;
		}
		else if (SqrtOrExp > 60 && SqrtOrExp < 76) {
			RandomNum = Math.floor(Math.random()*2) + 1;
			IsGood = true;
		}
		else {
			RandomNum = 1/(Math.floor(Math.random()*3) + 1);
			IsGood = false;
		}
	}
	else {
		RandomNum = Math.floor(Math.random()*(5 + Score/5)) + 1;
		if (RandomSymbol == '+') {
			IsGood = true;
		}
		else {
			IsGood = false;
		}
	}
	
	if (RandomSymbol == "log") {
		return (`${RandomSymbol}(Score)`);
	}
	else {return (`${RandomSymbol}${RandomNum.toFixed(2)}`);}
}

function RunGame() {
	GameStarted = true;
	SetRandPos(TheClickableBox);
	TheClickableBox.style.display = "flex";
	TheClickableBox.style.pointerEvents = "auto";
	Disappear = setTimeout(function() {TheClickableBox.classList.add("Disapear"); }, Timer);
	GoalText.innerHTML = "Survive for as long as you can! Try to prevent your score from falling below 0. And good luck, you'll need it...";
	TheClickableBox.classList.add("Apear");
	BoxText.innerHTML = RandReward();
	ScoreArea.innerHTML = `Score: ${Score} | Highscore: ${Highscore} | Time: ${Time} | Longest Survived: ${LongestTime}`;
	HP.innerHTML = `HP: ${PlrHealth}`;
	if (IsGood) {
		TheClickableBox.style.backgroundColor = "#05ff33";
	}
	else {TheClickableBox.style.backgroundColor = "#ff0000";}
}

TheClickableBox.addEventListener("animationend", function(AnimationEvt) {
	if (AnimationEvt.animationName == "Disapear") {
		TheClickableBox.style.display = "none";
		TheClickableBox.style.pointerEvents = "none";
		TheClickableBox.classList.remove("Disapear");
		
		setTimeout(RunGame, Tickrate);
	}
	else if(AnimationEvt.animationName == "OnClicked") {
		TheClickableBox.classList.remove("Onclicked");
		BoxText.innerHTML = RandReward();
		CheckGood(TheClickableBox);
		TheClickableBox.style.pointerEvents = "auto";
		ScoreArea.innerHTML = "Score: "+Score;
		HP.innerHTML = `HP: ${PlrHealth}`;
		RunGame();
	}
});

TheClickableBox.addEventListener("click", function() {
	TheClickableBox.style.pointerEvents = "none";
	TheClickableBox.classList.remove("Disapear");
	clearTimeout(Disappear);
	switch (RandomSymbol) {
		case '+':
			Score += RandomNum;
			break;
		case '-':
			Score -= RandomNum;
			break;
		case 'x':
			Score *= RandomNum;
			break;
		case '/':
			Score /= RandomNum;
			break;
		case "log":
			if (Score <= 0) {
				PlrHealth = 0;
				CheckScore();
			}
			Score = Math.log10(Score);
			break;
		case "^":
			Score = Score ** RandomNum;
			break;
	}
	Score = Math.round(Score);
	CheckScore();
	if (IsGood) {
		GameAudioTbl[0].play();
	}
	else {
		GameAudioTbl[1].play();
	}
	setTimeout(function() {
		if (IsGood) {
			GameAudioTbl[2].currentTime = 0;
			setTimeout(function() {
				GameAudioTbl[2].pause();
			}, 200);
			GameAudioTbl[2].play();
		}
		else {
			GameAudioTbl[3].currentTime = 0.14;
			setTimeout(function() {
				GameAudioTbl[3].pause();
			}, 750);
			GameAudioTbl[3].play();
		}
	}, 700);
	TheClickableBox.classList.add("Onclicked");
});

function Quiz(Section) {
	QnNum++;
	let SelectedQuizArea = QuizArea[Section];
	SelectedPlace = Section;
	RandomGenAns(SelectedQuizArea, Section);
}

function ChangeColor(bool) {
	for (const Index in ToWhite) {
		if (bool) {
			ToWhite[Index].style.color = "black";
		}
		else {ToWhite[Index].style.color = "white";}
	}
}

Section1.addEventListener("click", function() {
	hideall();
	Page1.style.display = "block";
	Body.style.backgroundImage = 'url("Images/Math.jpg")';
	Page1.classList.add('animate-Slide');
	Heading.style.backgroundColor = "#0786cf95";
	Quiz(0);
	ChangeColor(true);
});

Section2.addEventListener("click", function() {
	hideall();
	Page2.style.display = "block";
	Body.style.backgroundImage = 'url("Images/Math2.jpg")';
	Page2.classList.add('animate-Slide');
	Heading.style.backgroundColor = "#0b397595";
	Quiz(1);
	ChangeColor(false);
});

Section3.addEventListener("click", function() {
	hideall();
	Page3.style.display = "block";
	Body.style.backgroundImage = 'url("Images/Math3.jpg")';
	Page3.classList.add('animate-Slide');
	Heading.style.backgroundColor = "#0b397595";
	Quiz(2);
	ChangeColor(false);
});

TheOpening.addEventListener("click", function() {
	hideall();
	OpeningPage.style.display = "block";
	OpeningPage.classList.add('animate-Slide');
	Heading.style.backgroundColor = "#0786cf95";
	Body.style.backgroundImage = 'url("Images/Math.jpg")';
	ChangeColor(true);
});

Survival.addEventListener("click", function() {
	HideGameMenu();
	RunClock();
	RunGame();
});

Retry.addEventListener("click", function() {
	HideGameMenu();
	PlrHealth = 5;
	Score = 100; Time = 0;
	TheClickableBox.style.pointerEvents = "none";
	RunClock();
	RunGame();
});

InfoPanel.addEventListener("click", function() {
	if (isShowing) {UsefulInfo.style.display = "none"; isShowing = false;}
	else {UsefulInfo.style.display = "block"; isShowing = true;}
});

hideall();
OpeningPage.style.display = "block";
OpeningPage.classList.add('animate-Slide');