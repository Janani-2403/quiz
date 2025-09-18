// Quiz Data (split into categories)
const questions = {
  html: [
   {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Modern Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<href>", correct: false },
      { text: "<a>", correct: true },
      { text: "<hyperlink>", correct: false }
    ]
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false }
    ]
  },
  {
    question: "Which tag is used to display the largest heading?",
    answers: [
      { text: "<h1>", correct: true },
      { text: "<h6>", correct: false },
      { text: "<heading>", correct: false },
      { text: "<head>", correct: false }
    ]
  },
  {
    question: "Which tag is used to insert an image?",
    answers: [
      { text: "<image>", correct: false },
      { text: "<src>", correct: false },
      { text: "<pic>", correct: false },
      { text: "<img>", correct: true }
    ]
  },
  {
    question: "Which attribute specifies a unique identifier in HTML?",
    answers: [
      { text: "class", correct: false },
      { text: "style", correct: false },
      { text: "id", correct: true },
      { text: "name", correct: false }
    ]
  },
  {
    question: "What does the <br> tag do?",
    answers: [
      { text: "Inserts a line break", correct: true },
      { text: "Bold text", correct: false },
      { text: "Add border", correct: false },
      { text: "Insert paragraph", correct: false }
    ]
  },
  {
    question: "Which tag is used for a table row?",
    answers: [
      { text: "<td>", correct: false },
      { text: "<tr>", correct: true },
      { text: "<table>", correct: false },
      { text: "<th>", correct: false }
    ]
  },
  {
    question: "What is the correct HTML for creating a checkbox?",
    answers: [
      { text: "<input type='checkbox'>", correct: true },
      { text: "<check>", correct: false },
      { text: "<input type='check'>", correct: false },
      { text: "<checkbox>", correct: false }
    ]
  },
  {
    question: "Which tag is used for creating an ordered list?",
    answers: [
      { text: "<ul>", correct: false },
      { text: "<li>", correct: false },
      { text: "<list>", correct: false },
      { text: "<ol>", correct: true }
    ]
  },
  {
    question: "Which HTML tag is used for creating a list item?",
    answers: [
      { text: "<ul>", correct: false },
      { text: "<item>", correct: false },
      { text: "<li>", correct: true },
      { text: "<ol>", correct: false }
    ]
  },
  {
    question: "Which HTML element is used to define a paragraph?",
    answers: [
      { text: "<p>", correct: true },
      { text: "<para>", correct: false },
      { text: "<paragraph>", correct: false },
      { text: "<text>", correct: false }
    ]
  },
  {
    question: "Which attribute is used to provide alternative text for an image?",
    answers: [
      { text: "title", correct: false },
      { text: "alt", correct: true },
      { text: "src", correct: false },
      { text: "desc", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create a numbered list?",
    answers: [
      { text: "<ul>", correct: false },
      { text: "<list>", correct: false },
      { text: "<li>", correct: false },
      { text: "<ol>", correct: true }
    ]
  },
  {
    question: "Which HTML tag is used to create a bullet list?",
    answers: [
      { text: "<ul>", correct: true },
      { text: "<ol>", correct: false },
      { text: "<li>", correct: false },
      { text: "<list>", correct: false }
    ]
  },
  {
    question: "Which HTML element is used to display preformatted text?",
    answers: [
      { text: "<text>", correct: false },
      { text: "<pre>", correct: true },
      { text: "<code>", correct: false },
      { text: "<tt>", correct: false }
    ]
  },
  {
    question: "Which HTML element is used to define emphasized text?",
    answers: [
      { text: "<i>", correct: false },
      { text: "<strong>", correct: false },
      { text: "<em>", correct: true },
      { text: "<italic>", correct: false }

    ]
  },
  {
    question: "Which HTML element is used for bold text?",
    answers: [
      { text: "<b>", correct: true },
      { text: "<strong>", correct: false },
      { text: "<bold>", correct: false },
      { text: "<em>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create a dropdown list?",
    answers: [
      { text: "<dropdown>", correct: false },
      { text: "<select>", correct: true },
      { text: "<option>", correct: false },
      { text: "<list>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create a form?",
    answers: [
      { text: "<form>", correct: true },
      { text: "<input>", correct: false },
      { text: "<forms>", correct: false },
      { text: "<fieldset>", correct: false }
    ]
  },
  {
    question: "Which HTML attribute is used to specify the URL of a link?",
    answers: [
      { text: "src", correct: false },
      { text: "link", correct: false },
      { text: "href", correct: true },
      { text: "url", correct: false }
    ]
  },
  {
    question: "Which tag is used to create a table?",
    answers: [
      { text: "<tab>", correct: false },
      { text: "<tbody>", correct: false },
      { text: "<tr>", correct: false },
      { text: "<table>", correct: true }
    ]
  },
  {
    question: "Which HTML tag defines a table header?",
    answers: [
      { text: "<th>", correct: true },
      { text: "<td>", correct: false },
      { text: "<tr>", correct: false },
      { text: "<thead>", correct: false }
    ]
  },
  {
    question: "Which HTML element is used for playing video files?",
    answers: [
      { text: "<media>", correct: false },
      { text: "<video>", correct: true },
      { text: "<movie>", correct: false },
      { text: "<mp4>", correct: false }
    ]
  },
  {
    question: "Which HTML element is used for playing audio files?",
    answers: [
      { text: "<sound>", correct: false },
      { text: "<music>", correct: false },
      { text: "<audio>", correct: true },
      { text: "<mp3>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to insert a line (horizontal rule)?",
    answers: [
      { text: "<line>", correct: false },
      { text: "<border>", correct: false },
      { text: "<break>", correct: false },
      { text: "<hr>", correct: true }
    ]
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: [
      { text: "style", correct: true },
      { text: "class", correct: false },
      { text: "css", correct: false },
      { text: "styles", correct: false }
    ]
  },
  {
    question: "Which HTML element is used for metadata?",
    answers: [
      { text: "<head>", correct: false },
      { text: "<data>", correct: false },
      { text: "<meta>", correct: true },
      { text: "<info>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to define a section in a document?",
    answers: [
      { text: "<section>", correct: true },
      { text: "<div>", correct: false },
      { text: "<span>", correct: false },
      { text: "<part>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to display a tooltip when hovering?",
    answers: [
      { text: "alt", correct: false },
      { text: "hover", correct: false },
      { text: "title", correct: true },
      { text: "tooltip", correct: false }
    ]
  }
],
  css: [
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Java", correct: false },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "Which property is used to change the background color in CSS?",
    answers: [
      { text: "bgcolor", correct: false },
      { text: "background-color", correct: true },
      { text: "color", correct: false },
      { text: "background-style", correct: false }
    ]
  },
  {
    question: "Which property controls text size?",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-style", correct: false },
      { text: "size", correct: false },
      { text: "font", correct: false }
    ]
  },
  {
    question: "Which property is used for bold text?",
    answers: [
      { text: "bold", correct: false },
      { text: "font-bold", correct: false },
      { text: "font-weight", correct: true },
      { text: "text-weight", correct: false }
    ]
  },
  {
    question: "Which property is used to align text in CSS?",
    answers: [
      { text: "align", correct: false },
      { text: "font-align", correct: false },
      { text: "position", correct: false },
      { text: "text-align", correct: true }
    ]
  },
  {
    question: "Which CSS property is used to change text color?",
    answers: [
      { text: "font-color", correct: false },
      { text: "color", correct: true },
      { text: "text-color", correct: false },
      { text: "background", correct: false }
    ]
  },
  {
    question: "Which CSS property is used for spacing inside an element?",
    answers: [
      { text: "padding", correct: true },
      { text: "margin", correct: false },
      { text: "space", correct: false },
      { text: "border-spacing", correct: false }
    ]
  },
  {
    question: "Which property changes the outside spacing of an element?",
    answers: [
      { text: "padding", correct: false },
      { text: "border", correct: false },
      { text: "margin", correct: true },
      { text: "outline", correct: false }
    ]
  },
  {
    question: "Which CSS property makes text italic?",
    answers: [
      { text: "italic", correct: false },
      { text: "font-style", correct: true },
      { text: "font-italic", correct: false },
      { text: "style", correct: false }
    ]
  },
  {
    question: "Which CSS property makes text uppercase?",
    answers: [
      { text: "text-transform", correct: true },
      { text: "font-case", correct: false },
      { text: "case", correct: false },
      { text: "transform", correct: false }
    ]
  },
  {
    question: "Which property makes an element float left or right?",
    answers: [
      { text: "position", correct: false },
      { text: "align", correct: false },
      { text: "direction", correct: false },
      { text: "float", correct: true }
    ]
  },
  {
    question: "Which property is used to set the element’s position?",
    answers: [
      { text: "position", correct: true },
      { text: "display", correct: false },
      { text: "float", correct: false },
      { text: "align", correct: false }
    ]
  },
  {
    question: "Which CSS property sets the line spacing?",
    answers: [
      { text: "spacing", correct: false },
      { text: "letter-spacing", correct: false },
      { text: "line-height", correct: true },
      { text: "word-spacing", correct: false }
    ]
  },
  {
    question: "Which property is used to set background image?",
    answers: [
      { text: "background-image", correct: true },
      { text: "image", correct: false },
      { text: "background-url", correct: false },
      { text: "img", correct: false }
    ]
  },
  {
    question: "Which property is used to control element visibility?",
    answers: [
      { text: "display", correct: false },
      { text: "hidden", correct: false },
      { text: "show", correct: false },
      { text: "visibility", correct: true }
    ]
  },
  {
    question: "Which property is used to set border color?",
    answers: [
      { text: "border-color", correct: true },
      { text: "color-border", correct: false },
      { text: "border-style", correct: false },
      { text: "outline", correct: false }
    ]
  },
  {
    question: "Which property controls element display type?",
    answers: [
      { text: "type", correct: false },
      { text: "block", correct: false },
      { text: "display", correct: true },
      { text: "inline", correct: false }
    ]
  },
  {
    question: "Which property sets the maximum width of an element?",
    answers: [
      { text: "max-width", correct: true },
      { text: "width", correct: false },
      { text: "min-width", correct: false },
      { text: "size", correct: false }
    ]
  },
  {
    question: "Which CSS property sets the minimum height of an element?",
    answers: [
      { text: "height", correct: false },
      { text: "min-height", correct: true },
      { text: "max-height", correct: false },
      { text: "line-height", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to set shadows?",
    answers: [
      { text: "shadow", correct: false },
      { text: "drop-shadow", correct: false },
      { text: "element-shadow", correct: false },
      { text: "box-shadow", correct: true }
    ]
  },
  {
    question: "Which property is used to round corners?",
    answers: [
      { text: "border-radius", correct: true },
      { text: "corner", correct: false },
      { text: "border-corner", correct: false },
      { text: "round", correct: false }
    ]
  },
  {
    question: "Which property controls stacking order?",
    answers: [
      { text: "stack", correct: false },
      { text: "position", correct: false },
      { text: "z-index", correct: true },
      { text: "index", correct: false }
    ]
  },
  {
    question: "Which CSS property controls cursor style?",
    answers: [
      { text: "mouse", correct: false },
      { text: "pointer", correct: false },
      { text: "hover", correct: false },
      { text: "cursor", correct: true },
    ]
  },
  {
    question: "Which CSS property controls the transition effect?",
    answers: [
      { text: "transition", correct: true },
      { text: "effect", correct: false },
      { text: "animate", correct: false },
      { text: "animation", correct: false }
    ]
  },
  {
    question: "Which CSS property defines animation?",
    answers: [
      { text: "motion", correct: false },
      { text: "animation", correct: true },
      { text: "effect", correct: false },
      { text: "keyframe", correct: false }
    ]
  },
  {
    question: "Which property is used for flexible box layout?",
    answers: [
      { text: "display: flex", correct: true },
      { text: "flex-box", correct: false },
      { text: "grid", correct: false },
      { text: "float", correct: false }
    ]
  },
  {
    question: "Which property is used for grid layout?",
    answers: [
      { text: "grid-box", correct: false },
      { text: "flex", correct: false },
      { text: "display: grid", correct: true },
      { text: "float", correct: false }
    ]
  },
  {
    question: "Which property sets the space between letters?",
    answers: [
      { text: "letter-spacing", correct: true },
      { text: "word-spacing", correct: false },
      { text: "line-height", correct: false },
      { text: "spacing", correct: false }
    ]
  },
  {
    question: "Which property sets the space between words?",
    answers: [
      { text: "letter-spacing", correct: false },
      { text: "spacing", correct: false },
      { text: "line-height", correct: false },
      { text: "word-spacing", correct: true }
    ]
  },
  {
    question: "Which property is used for gradient backgrounds?",
    answers: [
      { text: "background-image: linear-gradient()", correct: true },
      { text: "gradient", correct: false },
      { text: "background-gradient", correct: false },
      { text: "color-gradient", correct: false }
    ]
  }
],
  javascript: [
  {
    question: "Which language is used to add interactivity to a webpage?",
    answers: [
      { text: "C++", correct: false },
      { text: "JavaScript", correct: true },
      { text: "PHP", correct: false },
      { text: "Ruby", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "/* */", correct: false },
      { text: "#", correct: false },
      { text: "<!-- -->", correct: false }
    ]
  },
  {
    question: "Which method is used to output data to the console in JavaScript?",
    answers: [
      { text: "console.print()", correct: false },
      { text: "console.write()", correct: false },
      { text: "console.log()", correct: true },
      { text: "print.log()", correct: false }
    ]
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    answers: [
      { text: "var, let, const", correct: true },
      { text: "int", correct: false },
      { text: "string", correct: false },
      { text: "declare", correct: false }
    ]
  },
  {
    question: "Which operator checks both value and type?",
    answers: [
      { text: "==", correct: false },
      { text: "===", correct: true },
      { text: "=", correct: false },
      { text: "!==", correct: false }
    ]
  },
  {
    question: "Which operator is used for strict inequality?",
    answers: [
      { text: "!==", correct: true },
      { text: "!=", correct: false },
      { text: "=", correct: false },
      { text: "===", correct: false }
    ]
  },
  {
    question: "Which function converts JSON string into object?",
    answers: [
      { text: "JSON.stringify()", correct: false },
      { text: "parse.JSON()", correct: false },
      { text: "JSON.parse()", correct: true },
      { text: "object.JSON()", correct: false }
    ]
  },
  {
    question: "Which function converts object into JSON string?",
    answers: [
      { text: "JSON.parse()", correct: false },
      { text: "object.toJSON()", correct: false },
      { text: "string.JSON()", correct: false },
      { text: "JSON.stringify()", correct: true }
    ]
  },
  {
    question: "Which method adds an element at the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false }
    ]
  },
  {
    question: "Which method removes the last element of an array?",
    answers: [
      { text: "push()", correct: false },
      { text: "pop()", correct: true },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false }
    ]
  },
  {
    question: "Which method removes the first element of an array?",
    answers: [
      { text: "pop()", correct: false },
      { text: "unshift()", correct: false },
      { text: "shift()", correct: true },
      { text: "slice()", correct: false }
    ]
  },
  {
    question: "Which method adds an element at the beginning of an array?",
    answers: [
      { text: "unshift()", correct: true },
      { text: "push()", correct: false },
      { text: "shift()", correct: false },
      { text: "concat()", correct: false }
    ]
  },
  {
    question: "Which method joins two or more arrays?",
    answers: [
      { text: "join()", correct: false },
      { text: "merge()", correct: false },
      { text: "combine()", correct: false },
      { text: "concat()", correct: true }
    ]
  },
  {
    question: "Which keyword is used to define a constant in JavaScript?",
    answers: [
      { text: "const", correct: true },
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "define", correct: false }
    ]
  },
  {
    question: "What will typeof null return?",
    answers: [
      { text: "null", correct: false },
      { text: "undefined", correct: false },
      { text: "object", correct: true },
      { text: "boolean", correct: false }
    ]
  },
  {
    question: "Which operator is used for exponentiation?",
    answers: [
      { text: "^", correct: false },
      { text: "pow", correct: false },
      { text: "**", correct: true },
      { text: "exp", correct: false }
    ]
  },
  {
    question: "Which method is used to find length of a string?",
    answers: [
      { text: "size()", correct: false },
      { text: "length", correct: true },
      { text: "count()", correct: false },
      { text: "chars()", correct: false }
    ]
  },
  {
    question: "Which method is used to search for a string inside another?",
    answers: [
      { text: "find()", correct: false },
      { text: "includes()", correct: false },
      { text: "searchFor()", correct: false },
      { text: "indexOf()", correct: true }
    ]
  },
  {
    question: "Which method checks if a string contains a given substring?",
    answers: [
      { text: "includes()", correct: true },
      { text: "has()", correct: false },
      { text: "indexOf()", correct: false },
      { text: "contains()", correct: false }
    ]
  },
  {
    question: "Which loop is guaranteed to run at least once?",
    answers: [
      { text: "for", correct: false },
      { text: "do...while", correct: true },
      { text: "while", correct: false },
      { text: "forEach", correct: false }
    ]
  },
  {
    question: "Which statement is used to exit a loop?",
    answers: [
      { text: "exit", correct: false },
      { text: "stop", correct: false },
      { text: "return", correct: false },
      { text: "break", correct: true }
    ]
  },
  {
    question: "Which statement is used to skip an iteration in a loop?",
    answers: [
      { text: "continue", correct: true },
      { text: "skip", correct: false },
      { text: "break", correct: false },
      { text: "return", correct: false }
    ]
  },
  {
    question: "Which object represents the browser window?",
    answers: [
      { text: "document", correct: false },
      { text: "navigator", correct: false },
      { text: "window", correct: true },
      { text: "console", correct: false }
    ]
  },
  {
    question: "Which object represents the HTML document?",
    answers: [
      { text: "document", correct: true },
      { text: "window", correct: false },
      { text: "console", correct: false },
      { text: "navigator", correct: false }
    ]
  },
  {
    question: "Which event occurs when a user clicks an HTML element?",
    answers: [
      { text: "onhover", correct: false },
      { text: "onpress", correct: false },
      { text: "onclick", correct: true },
      { text: "onchange", correct: false }
    ]
  },
  {
    question: "Which method is used to select an element by ID?",
    answers: [
      { text: "document.getElementById()", correct: true },
      { text: "document.query()", correct: false },
      { text: "document.getElement()", correct: false },
      { text: "document.select()", correct: false }
    ]
  },
  {
    question: "Which method is used to select elements by class name?",
    answers: [
      { text: "document.getClass()", correct: false },
      { text: "document.getElementsByClassName()", correct: true },
      { text: "document.queryClass()", correct: false },
      { text: "document.selectClass()", correct: false }
    ]
  },
  {
    question: "Which method is used to set a timer function?",
    answers: [
      { text: "setInterval()", correct: false },
      { text: "setTimer()", correct: false },
      { text: "delay()", correct: false },
      { text: "setTimeout()", correct: true }
    ]
  },
  {
    question: "Which method is used to repeatedly call a function at intervals?",
    answers: [
      { text: "setInterval()", correct: true },
      { text: "setTimeout()", correct: false },
      { text: "loop()", correct: false },
      { text: "repeat()", correct: false }
    ]
  }
]
};

// Select Elements
// Quiz Data (split into categories)
// (Your existing questions array remains unchanged above...)

const startContainer = document.getElementById("start-container");
const quizContainer = document.getElementById("quiz-container");
const questionElement = document.getElementById("question");
const progressElement = document.getElementById("progress");
const timerElement = document.getElementById("timer");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");
const backButton = document.getElementById("back-btn");
const quizTitle = document.getElementById("quiz-title");

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10; // seconds per question
let timer;         // timer reference

// Start Quiz for a category
function startQuiz(category) {
  startContainer.classList.add("hide");
  quizContainer.classList.remove("hide");
  resultContainer.classList.add("hide");

  quizTitle.innerText = category.toUpperCase() + " Quiz";

  currentQuestions = questions[category];
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

// Show Question
function showQuestion() {
  resetState();
  let currentQuestion = currentQuestions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  progressElement.innerText = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });

  // Start timer
  startTimer();
}

// Timer function
function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  timerElement.innerText = `Time Left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;  // first reduce time

    timerElement.innerText = `Time Left: ${timeLeft}s`;  // then show it

    if (timeLeft === 0) {
      clearInterval(timer);
      lockAnswers();
      alert("⏰ Time's up!");
      nextButton.style.display = "block";
    }
  }, 1000);
}



// Lock answers when time runs out
function lockAnswers() {
  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
}

// Reset State
function resetState() {
  clearInterval(timer);
  nextButton.style.display = "none";
  timerElement.innerText = "";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// Select Answer
function selectAnswer(e) {
  clearInterval(timer);
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

// Handle Next Button
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Show Result
function showResult() {
  resetState();
  questionElement.innerHTML = "";
  progressElement.innerText = "";
  scoreElement.innerHTML = `You scored ${score} out of ${currentQuestions.length}!`;
  resultContainer.classList.remove("hide");
  nextButton.style.display = "none";
}

// Event Listeners
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < currentQuestions.length) {
    handleNextButton();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", () => {
  startContainer.classList.remove("hide");
  quizContainer.classList.add("hide");
});

backButton.addEventListener("click", () => {
  quizContainer.classList.add("hide");
  resultContainer.classList.add("hide");
  startContainer.classList.remove("hide");
  score = 0;
  currentQuestionIndex = 0;
});
