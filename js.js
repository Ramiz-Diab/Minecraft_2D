
const worldEl = document.getElementById("world");
const inventoryEl = document.getElementById("inventory");
const createBtn = document.getElementById("createMap");
const resetBtn = document.getElementById("reset");
const sizeInput = document.getElementById("mapSize");

let selectedTool = null;
let selectedInventoryIndex = null;
let inventory = [];

// اختيار الأدوات
document.querySelectorAll("[data-tool]").forEach(btn => {
  btn.onclick = () => (selectedTool = btn.dataset.tool);
});

// إنشاء العالم كامل
function createWorld(size) {
  worldEl.innerHTML = "";

  // كِبر المكعبات حسب حجم الشاشة
  worldEl.style.gridTemplateColumns = `repeat(${size}, minmax(50px, 1fr))`;
  worldEl.style.gridTemplateRows = `repeat(${size}, minmax(50px, 1fr))`;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {

      const tile = document.createElement("div");
      let type = "";

      // طبقات العالم
      
if (row === size - 1) {
  type = "rock";              // الصف الأخير
}
else if (row >= size - 3) {
  type = "rock";              // 3 صفوف صخر
}
else if (row >= size - 5) {
  type = Math.random() > 0.5 ? "dirt" : "rock";  // خليط
}
else if (row === size - 6) {
  type = "dirt";              // طبقة التراب
}
else if (row === size - 7) {
  type = "grass";             // سطح الأرض
}
else {
  type = "";                  // سماء
}


      tile.className = `tile ${type}`;
      tile.dataset.type = type;
      worldEl.appendChild(tile);
    }
  }

  generateTree(size);
}

// شجرة كاملة (خشب + ورق)
function generateTree(size) {
  const ground = size - 7;
  const x = Math.floor(Math.random() * size);

  // جذع
  for (let h = 0; h < 3; h++) {
    const i = (ground - h - 1) * size + x;
    if (!worldEl.children[i]) continue;

    const tile = worldEl.children[i];
    tile.className = "tile tree";
    tile.dataset.type = "tree";
  }

  // أوراق
  const leafRow = ground - 4;
  for (let dx = -1; dx <= 1; dx++) {
    const i = leafRow * size + (x + dx);
    if (!worldEl.children[i]) continue;

    const tile = worldEl.children[i];
    tile.className = "tile leaves";
    tile.dataset.type = "leaves";
  }
}

// حدث الضغط على الـ world
worldEl.addEventListener("click", e => {
  const tile = e.target;
  const type = tile.dataset.type;

  // إزالة بلوك
  if (type && selectedTool && toolMatch(selectedTool, type)) {
    inventory.push(type);
    renderInventory();

    tile.className = "tile";
    tile.dataset.type = "";
    return;
  }

  // وضع بلوك
  if (!type && selectedInventoryIndex !== null) {
    const newType = inventory[selectedInventoryIndex];

    tile.className = `tile ${newType}`;
    tile.dataset.type = newType;

    inventory.splice(selectedInventoryIndex, 1);
    selectedInventoryIndex = null;
    renderInventory();
  }
});

// قواعد الأدوات
function toolMatch(tool, type) {
  return (
    (tool === "axe" && (type === "tree" || type === "leaves")) ||
    (tool === "pickaxe" && type === "rock") ||
    (tool === "shovel" && type === "dirt")
  );
}

// المخزون
function renderInventory() {
  inventoryEl.innerHTML = "";

  inventory.forEach((type, index) => {
    const item = document.createElement("div");
    item.className = `inv-item ${type}`;
    item.onclick = () => (selectedInventoryIndex = index);
    inventoryEl.appendChild(item);
  });
}

// زر الإنشاء
createBtn.onclick = () => {
  const size = Number(sizeInput.value);

  if (!size || size < 10 || size > 40) {
    alert("أدخل حجم بين 10 و 40");
    return;
  }
  createWorld(size);
};

// زر إعادة الضبط
resetBtn.onclick = () => {
  inventory = [];
  selectedInventoryIndex = null;
  renderInventory();
  worldEl.innerHTML = "";
};
