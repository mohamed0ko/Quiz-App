//get selector
let countSpan = document.querySelector(".count span");
let bulletsContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");
let button = document.querySelector(".submit-button");
let contentBullets = document.querySelector(".bullets");
let contentResult = document.querySelector(".results");
let contentContDown = document.querySelector(".countdown");

//------------

let currentIndex = 0;
let rightAnswer = 0;
let countDownInterval;

function getAnswer() {
  let request = new XMLHttpRequest();

  request.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      let questionsObject = JSON.parse(this.responseText);
      let qCount = questionsObject.length;

      //create Questions Count
      createBullets(qCount);
      //send data

      Questions(questionsObject[currentIndex], qCount);

      //countDown

      countDown(3, qCount);

      button.addEventListener("click", function () {
        // answers is correct
        let rightAnswers = questionsObject[currentIndex].right_answer;

        currentIndex++;
        // check answers if correct
        checkAnswers(rightAnswers, qCount);
        //delete content and add another

        quizArea.innerHTML = "";
        answersArea.innerHTML = "";
        Questions(questionsObject[currentIndex], qCount);

        // index of bullets

        bulletsIndex();

        //show result

        showResult(qCount);

        //countDown
        clearInterval(countDownInterval);
        countDown(3, qCount);
      });
    }
  };
  request.open("GET", "questions_json.json", true);
  request.send();
}
getAnswer();

//create  Questions Count -> num  = 9
function createBullets(num) {
  countSpan.innerHTML = num;

  //create span
  for (i = 0; i < num; i++) {
    let bulletsSpan = document.createElement("span");
    if (i === 0) {
      bulletsSpan.classList = "on";
    }
    bulletsContainer.appendChild(bulletsSpan);
  }
}

function Questions(obj, num) {
  if (currentIndex < num) {
    //crate h2 title
    let elementH2 = document.createElement("h2");
    let textH2 = document.createTextNode(obj.title);

    elementH2.appendChild(textH2);
    quizArea.appendChild(elementH2);

    for (i = 1; i <= 4; i++) {
      //create questions
      let answersDiv = document.createElement("div");
      answersDiv.classList.add("answer");
      //radio
      let answersRadio = document.createElement("input");
      answersRadio.type = "radio";
      answersRadio.name = "questions";
      answersRadio.id = `answer_${i}`;
      answersRadio.dataset.answer = obj[`answer_${i}`];
      answersDiv.appendChild(answersRadio);
      answersArea.appendChild(answersDiv);
      //label
      let answersLabel = document.createElement("label");
      answersLabel.htmlFor = `answer_${i}`;
      let answersLabelText = document.createTextNode(obj[`answer_${i}`]);
      answersLabel.appendChild(answersLabelText);
      answersDiv.appendChild(answersLabel);
      answersArea.appendChild(answersDiv);
    }
  }
}

const checkAnswers = (rAnswers, count) => {
  let answer = document.getElementsByName("questions");

  let choseAnswers;
  for (i = 0; i < answer.length; i++) {
    if (answer[i].checked) {
      choseAnswers = answer[i].dataset.answer;
    }
  }

  if (rAnswers == choseAnswers) {
    rightAnswer++;
    console.log("GOD");
  }
};

function bulletsIndex() {
  let allSpanBullets = document.querySelectorAll(".bullets .spans span");

  let spanIndex = Array.from(allSpanBullets);

  spanIndex.forEach((span, key) => {
    if (currentIndex === key) {
      span.classList = "on";
    }
  });
}

function showResult(count) {
  let theResult;
  if (currentIndex === count) {
    quizArea.remove();
    answersArea.remove();
    button.remove();
    contentBullets.remove();

    if (rightAnswer > count / 2 && rightAnswer < count) {
      theResult = `<span class ='good'>Good</span> ${rightAnswer} of ${count}`;
    } else if (rightAnswer === count) {
      theResult = `<span class ='perfect'>perfect </span> All answers is perfect`;
    } else {
      theResult = `<span class ='bad'>bad</span> ${rightAnswer} of ${count}`;
    }

    contentResult.innerHTML = theResult;
    contentResult.style.padding = "10px";
    contentResult.style.background = "white";
    contentResult.style.marginTop = "10px";
  }
}

function countDown(duration, count) {
  if (currentIndex < count) {
    let minutes, seconds;

    countDownInterval = setInterval(function () {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);

      minutes = minutes < 10 ? ` 0${minutes}` : minutes;
      seconds = seconds < 10 ? ` 0${seconds}` : seconds;

      contentContDown.innerHTML = `${minutes} : ${seconds}`;

      if (--duration < 0) {
        clearInterval(countDownInterval);
        button.click();
      }
    }, 1000);
  }
}
