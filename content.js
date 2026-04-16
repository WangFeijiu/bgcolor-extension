// 保存原始背景色，用于恢复
const originalBg = document.body.style.backgroundColor;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "setColor") {
    document.body.style.backgroundColor = message.color;
  } else if (message.action === "reset") {
    document.body.style.backgroundColor = originalBg;
  }
});
