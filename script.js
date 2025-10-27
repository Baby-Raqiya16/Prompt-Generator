const goalInput = document.getElementById("goalInput");
const toneSelect = document.getElementById("toneSelect");
const outputBox = document.getElementById("outputBox");

function buildPrompt() {
  const goal = goalInput.value.trim();
  const tone = toneSelect.value;

  if (!goal || !tone) {
    outputBox.textContent = "Please enter a goal and select a tone.";
    return;
  }

  let prefix = "";

  switch (tone) {
    case "funny":
      prefix = "Make it hilarious and absurd. Include jokes or unexpected twists.";
      break;
    case "poetic":
      prefix = "Use poetic language, metaphors, and emotional depth.";
      break;
    case "cinematic":
      prefix = "Describe it like a movie scene. Use dramatic visuals and pacing.";
      break;
    case "chaotic":
      prefix = "Make it wild, unpredictable, and full of energy.";
      break;
    case "serious":
      prefix = "Be clear, direct, and informative. No fluff.";
      break;
  }

  const finalPrompt = `${prefix} Task: ${goal}`;
  outputBox.textContent = finalPrompt;
}