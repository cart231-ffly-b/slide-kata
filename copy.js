const copyButton = document.getElementById("copy");
const promptText = document.getElementById("prompt");
const copyStatus = document.getElementById("copy-status");

function copyFromSelection() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(promptText);
  selection.removeAllRanges();
  selection.addRange(range);
  const copied = document.execCommand("copy");
  if (copied) selection.removeAllRanges();
  return copied;
}

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  let copied = false;
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(promptText.textContent);
      copied = true;
    } catch {
      // Some browsers deny clipboard access when the page is opened as a file.
    }
  }
  if (!copied) copied = copyFromSelection();
  copyStatus.textContent = copied ? "コピーしました" : "選択した文を手動でコピーしてください";
});
