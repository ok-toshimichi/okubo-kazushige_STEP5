const bgColorBtn = document.getElementById("bgColorBtn");
const textInput = document.getElementById("textInput");
const displayBtn = document.getElementById("displayBtn");
const addBtn = document.getElementById("addBtn");
const displayArea = document.getElementById("displayArea");
const rowCount = document.getElementById("rowCount");
const dataTableBody = document.getElementById("dataTableBody");

displayBtn.addEventListener("click", function() {
    const text = textInput.value.trim();

    if (text === "") {
        alert("入力値が空です。");
        return;
    }

    displayArea.textContent = text;

    displayArea.classList.toggle("highlight");
});

const colors = ["lightblue", "lightgreen", "lightcoral"];
let colorIndex = 0;

bgColorBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = colors[colorIndex];

    colorIndex = (colorIndex + 1) % colors.length;
});

function updateRowCount() {
    const count = dataTableBody.rows.length;

    rowCount.textContent = count;

    if (count >= 3) {
        displayBtn.style.display = "none";
    } else {
        displayBtn.style.display = "inline-block";
    }
}

// 設問4・5・6：「追加」ボタンのクリックイベント
addBtn.addEventListener("click", function() {
    const text = textInput.value.trim();
    if (text === "") {
        return; // 空の場合は追加しない
    }

    // 設問6：すでに3件以上表示されている場合は、一番古い（先頭の）行を削除する
    if (dataTableBody.rows.length >= 3) {
        dataTableBody.rows[0].remove();
    }

    // 1. 新しい行（tr）を作成
    const tr = document.createElement("tr");

    // 2. 「内容」のセル（td）を作成してテキストを入れる
    const textTd = document.createElement("td");
    textTd.textContent = text;

    // 3. 「操作」のセル（td）と「削除」ボタンを作成
    const actionTd = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";

    // 設問5：「削除」ボタンがクリックされたときの処理
    deleteBtn.addEventListener("click", function() {
        tr.remove(); // この行を削除
        updateRowCount();   // 行数カウントと「表示」ボタンの状態を更新
    });

    // 4. 要素を組み立ててテーブル（tbody）の最下部に追加
    actionTd.appendChild(deleteBtn);
    tr.appendChild(textTd);
    tr.appendChild(actionTd);
    dataTableBody.appendChild(tr);

    // 5. 行数カウントと「表示」ボタンの状態を更新
    updateRowCount();
});

for (let i = 1; i <= 5; i++) {
    console.log(i);
}
