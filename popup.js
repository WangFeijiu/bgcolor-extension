function setColor(color) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (c) => { document.body.style.backgroundColor = c; },
      args: [color],
    });
  });
}

function resetColor() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => { document.body.style.backgroundColor = ""; },
    });
  });
}

// 预设颜色按钮
document.querySelectorAll(".color-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setColor(btn.dataset.color);
  });
});

// 自定义颜色选择器
document.getElementById("customColor").addEventListener("input", (e) => {
  setColor(e.target.value);
});

// 恢复默认
document.getElementById("resetBtn").addEventListener("click", () => {
  resetColor();
});
