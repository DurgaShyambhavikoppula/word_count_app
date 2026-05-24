const textInput = document.getElementById("text-input");
const wordCount = document.getElementById("word-count");
const charCount = document.getElementById("char-count");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const resetBtn = document.getElementById("reset-btn");

let startTime = null;

textInput.addEventListener("keydown", () => {

  // Start timer only once
  if (!startTime) {
    startTime = new Date();
  }
});

textInput.addEventListener("input", () => {

  const text = textInput.value.trim();

  // Word count
  const words = text.length > 0
    ? text.split(/\s+/).length
    : 0;

  wordCount.textContent = words;

  // Character count
  charCount.textContent = textInput.value.length;

  // Calculate elapsed time only while typing
  if (startTime) {

    const currentTime = new Date();

    const timeElapsed =
      (currentTime - startTime) / 1000;

    timeDisplay.textContent =
      Math.floor(timeElapsed);

    // WPM Calculation
    if (timeElapsed > 0) {

      const wpm =
        Math.round((words / timeElapsed) * 60);

      wpmDisplay.textContent = wpm;
    }
  }
});

// Reset button
resetBtn.addEventListener("click", () => {

  textInput.value = "";

  wordCount.textContent = 0;
  charCount.textContent = 0;
  timeDisplay.textContent = 0;
  wpmDisplay.textContent = 0;

  startTime = null;
});