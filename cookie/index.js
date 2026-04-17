let count = 0;
// let hasGrandma = false;
let grandmaPrice = 5;
let grandmaCount = 0; // เก็บจำนวนคุณยายที่ซื้อไป
let totalAutoClick = 0; // เก็บค่าที่ต้องบวกเพิ่มในทุกวินาที

const display = document.getElementById("count-display");
const clickbtn = document.getElementById("click");
const grandmaclickbtn = document.getElementById("grandma");

clickbtn.addEventListener("click", function () {
  count++;
  updateDisplay();
});

grandmaclickbtn.addEventListener("click", function () {
  if (count >= grandmaPrice) {
    count -= grandmaPrice;
    // if (!hasGrandma) {
    //   setInterval(grandmafunc, 1000);
    //   hasGrandma = true;
    // }

    grandmaCount++;
    totalAutoClick += 0.1;

    grandmaPrice += 2;

    if (grandmaCount === 1) {
      setInterval(grandmafunc, 1000);
    }

    updateDisplay();
  }
});

grandmaclickbtn.disabled = true;

function checkUnlock() {
  if (count >= grandmaPrice) {
    grandmaclickbtn.disabled = false;
  } else {
    grandmaclickbtn.disabled = true;
  }
}

function grandmafunc() {
  count += totalAutoClick;
  updateDisplay();
}

function updateDisplay() {
  display.innerText = count.toFixed(1);
  grandmaclickbtn.innerText = "Hire Grandma (Price: " + grandmaPrice + ")";
  // ใน updateDisplay() เพิ่มบรรทัดนี้:
  document.getElementById("stat-display").innerText =
    "Auto Power: " + totalAutoClick.toFixed(1) + " /s";
  checkUnlock();
}
