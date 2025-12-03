const tableBody = document.querySelector("#itemTable tbody");
const addRowBtn = document.querySelector("#addRow");
const form = document.querySelector("#invoiceForm");
const output = document.querySelector("#output");

// 行追加
addRowBtn.addEventListener("click", () => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td><input type="text" class="itemName" required></td>
    <td><input type="number" class="itemPrice" required></td>
    <td><input type="number" class="itemQty" required></td>
    <td><button type="button" class="deleteBtn">削除</button></td>
    `;
    tableBody.appendChild(tr);
});

// 行削除
tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("deleteBtn")) {
        const rows = tableBody.querySelectorAll("tr");
        if (rows.length > 1) {
            e.target.closest("tr").remove();
        }
    }
});

// 送信チェック
form.addEventListener("submit", (e) => {
    e.preventDefault();
    output.style.display = "none";

    let errors = [];

    const org = document.getElementById("orgName").value.trim();
    const name = document.getElementById("fullName").value.trim();
    const billing = document.querySelector("input[name='billing']:checked");

    if (!org) errors.push("団体名が入力されていません");
    if (!billing) errors.push("請求の種類が選択されていません");
    if (!name) errors.push("氏名が入力されていません");

    document.querySelectorAll(".itemName").forEach((el, i) => {
        if (!el.value.trim()) errors.push(`${i+1}行目の「購入物品」が空です`);
    });

    document.querySelectorAll(".itemPrice").forEach((el, i) => {
        if (!el.value.trim()) errors.push(`${i+1}行目の「単価」が空です`);
    });

    document.querySelectorAll(".itemQty").forEach((el, i) => {
        if (!el.value.trim()) errors.push(`${i+1}行目の「個数」が空です`);
    });

    if (errors.length > 0) {
        output.style.display = "block";
        output.style.background = "#ffe6e6";
        output.textContent = errors.join("\n");
        return;
    }

    output.style.display = "block";
    output.style.background = "#eefaff";
    output.textContent = "送信可能です！（ここから先はサーバ処理）";
});
