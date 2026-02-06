// You can replace or extend this list; the app loads it dynamically.
// Each question supports: text, choices[], answer (index), and optional explanation.

const QUESTIONS = [
  {
    text: "Which HTML element is used to include JavaScript code?",
    choices: ["<script>", "<javascript>", "<js>", "<code>"],
    answer: 0,
    explanation: "The <script> tag is the standard way to include or embed JavaScript."
  },
  {
    text: "What does CSS stand for?",
    choices: [
      "Cascading Style Sheets",
      "Creative Styling System",
      "Coded Style Syntax",
      "Cascaded Sheet Styles"
    ],
    answer: 0,
    explanation: "CSS stands for Cascading Style Sheets."
  },
  {
    text: "Inside which HTML element do we put the meta viewport tag?",
    choices: ["<body>", "<meta>", "<head>", "<viewport>"],
    answer: 2,
    explanation: "Meta tags, including viewport, belong in the <head> element."
  },
  {
    text: "Which array method creates a new array with elements that pass a test?",
    choices: ["map", "filter", "forEach", "reduce"],
    answer: 1,
    explanation: "filter returns a new array with items that satisfy the provided predicate."
  },
  {
    text: "What keyword declares a block-scoped variable in JavaScript?",
    choices: ["var", "let", "const", "static"],
    answer: 1,
    explanation: "Both let and const are block-scoped; let declares a mutable variable."
  },
  // Additional random questions
  {
    text: "Which HTTP method is typically used to retrieve data from a server?",
    choices: ["POST", "PUT", "GET", "DELETE"],
    answer: 2,
    explanation: "GET requests retrieve data without modifying server state."
  },
  {
    text: "Which CSS property makes text bold?",
    choices: ["font-weight", "font-style", "text-weight", "font-bold"],
    answer: 0,
    explanation: "Use font-weight (e.g., 700 or bold) to control text thickness."
  },
  {
    text: "Which JavaScript operator checks both value and type equality?",
    choices: ["==", "===", "=", "!="],
    answer: 1,
    explanation: "=== is the strict equality operator; it does not perform type coercion."
  },
  {
    text: "What does JSON stand for?",
    choices: [
      "Java Standard Object Notation",
      "JavaScript Object Notation",
      "Joined Source Object Names",
      "JavaScript Oriented Nodes"
    ],
    answer: 1,
    explanation: "JSON is a lightweight data format: JavaScript Object Notation."
  },
  {
    text: "Which HTML attribute provides alternative text for an image?",
    choices: ["title", "src", "alt", "aria-label"],
    answer: 2,
    explanation: "The alt attribute describes the image for screen readers and when it fails to load."
  },
  {
    text: "Which HTML tag is used to create a hyperlink?",
    choices: ["<link>", "<a>", "<href>", "<nav>"],
    answer: 1,
    explanation: "Use the anchor tag <a href=\"...\"> to create links."
  },
  {
    text: "Which array method adds an element to the end of an array?",
    choices: ["push", "pop", "shift", "unshift"],
    answer: 0,
    explanation: "push appends to the end; pop removes from the end."
  },
  {
    text: "Which CSS layout system is designed for two-dimensional layouts?",
    choices: ["Flexbox", "CSS Grid", "Floats", "Positioning"],
    answer: 1,
    explanation: "Grid excels at two-dimensional (rows and columns) layouts."
  },
  {
    text: "HTTPS adds which security protocol on top of HTTP?",
    choices: ["FTP", "TLS/SSL", "SSH", "SFTP"],
    answer: 1,
    explanation: "HTTPS uses TLS (formerly SSL) for encryption and authentication."
  },
  {
    text: "Which DOM method selects the first element that matches a CSS selector?",
    choices: ["getElementById", "querySelector", "querySelectorAll", "getElementsByClassName"],
    answer: 1,
    explanation: "querySelector returns the first matching element; querySelectorAll returns a NodeList of all matches."
  }
];
