// ===== 食品数据 =====
const foods = [
  { emoji: "🍮", name: "果冻", desc: "卡拉胶/魔芋胶形成网络，锁住水分，Q 弹爽滑。" },
  { emoji: "🍬", name: "软糖", desc: "明胶为主，热可逆凝胶，弹性好、不粘牙。" },
  { emoji: "🍡", name: "豆腐", desc: "大豆蛋白在凝固剂作用下形成的蛋白凝胶。" },
  { emoji: "🍧", name: "凉粉", desc: "淀粉或植物胶加热冷却后形成的传统凝胶小吃。" },
  { emoji: "🥛", name: "酸奶", desc: "乳酸菌发酵使酪蛋白聚集，形成细腻凝胶结构。" },
  { emoji: "🍮", name: "布丁", desc: "鸡蛋/明胶/琼脂加热凝固，口感绵密。" },
];

// 渲染食品卡片
const foodGrid = document.getElementById("foodGrid");
foods.forEach(f => {
  foodGrid.innerHTML += `
    <div class="food-card">
      <div class="food-emoji">${f.emoji}</div>
      <div class="food-info">
        <h3>${f.name}</h3>
        <p>${f.desc}</p>
      </div>
    </div>`;
});

// ===== AI 问答（本地知识库模拟）=====
const knowledge = {
  "软糖放久为什么变硬？": "软糖变硬主要有三个原因：①水分蒸发，凝胶网收缩变密；②明胶和糖分子连接更紧密，结构变僵硬；③水分流失后糖分结晶析出，质地变硬。所以开封后要密封保存哦。",
  "果冻里的胶安全吗？": "安全。果冻里的'胶'不是胶水，而是食品增稠剂。琼脂、卡拉胶来自海藻，明胶来自动物胶原蛋白，果胶来自柑橘皮和苹果渣，都是常见食品原料，安全性经过广泛检验。",
  "豆腐是凝胶吗？": "是的！豆腐是典型的蛋白凝胶。豆浆中的大豆蛋白在石膏或盐卤（凝固剂）作用下交联成三维网络，把水分锁住，就形成了细腻的凝胶结构。",
  "default": "这个问题我还在学习中～你可以试试问我：软糖为什么变硬、果冻里的胶安全吗、豆腐是凝胶吗。"
};

const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(q) {
  const answer = knowledge[q] || knowledge["default"];
  setTimeout(() => addMsg(answer, "bot"), 500);
}

chatSend.addEventListener("click", () => {
  const q = chatInput.value.trim();
  if (!q) return;
  addMsg(q, "user");
  chatInput.value = "";
  botReply(q);
});

chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") chatSend.click();
});

// 快速提问按钮
document.querySelectorAll(".quick-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const q = btn.dataset.q;
    addMsg(q, "user");
    botReply(q);
  });
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });
});
