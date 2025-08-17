/*Cookie 操作 */
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days*24*60*60*1000);
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function getCookie(name) {
    const value = "; " + document.cookie;
    const parts = value.split("; " + name + "=");
    if (parts.length === 2) return decodeURIComponent(parts.pop().split(";").shift());
    return null;
}

/*テーブル操作*/ 
function add(tableId, sumId, lackId, need) {
    var table = document.getElementById(tableId);
    var newRow = table.insertRow(-1);

    /*科目名*/
    var cell1 = newRow.insertCell(0);
    var subjectname = prompt("科目名を入力してください");
    if(subjectname === null) return;
    cell1.innerText = subjectname;

    /*単位数*/
    var cell2 = newRow.insertCell(1);
    var credits = prompt("単位数を半角で入力してください");
    if(credits === null) return;
    cell2.innerText = credits;

    /*削除ボタン*/
    var cell3 = newRow.insertCell(2);
    var delButton = document.createElement("button");
    delButton.innerText = "削除";
    delButton.onclick = function() {
        table.deleteRow(newRow.rowIndex);
        updateSum(tableId, sumId, lackId, need);
        saveTableCookie(tableId);
    };
    cell3.appendChild(delButton);

    updateSum(tableId, sumId, lackId, need);
    saveTableCookie(tableId);
}

function updateSum(tableId, sumId, lackId, need) {
    var table = document.getElementById(tableId);
    var sum = 0;

    for(var i=1; i < table.rows.length; i++){
        var credits = parseFloat(table.rows[i].cells[1].innerText);
        if(!isNaN(credits)){
            sum += credits;
        }
    }

    document.getElementById(sumId).innerText = sum;
    document.getElementById(lackId).innerText = Math.max(need - sum, 0);
}

/*Cookie 保存／復元*/
function saveTableCookie(tableId) {
    var table = document.getElementById(tableId);
    var data = [];
    for(var i=1; i < table.rows.length; i++){
        data.push({
            subject: table.rows[i].cells[0].innerText,
            credits: table.rows[i].cells[1].innerText
        });
    }
    setCookie("table_" + tableId, JSON.stringify(data), 700);
}

function loadTableCookie(tableId, sumId, lackId, need) {
    var cookieData = getCookie("table_" + tableId);
    if(!cookieData) return;

    var data = JSON.parse(cookieData);
    var table = document.getElementById(tableId);

    for(var i=0; i < data.length; i++){
        var newRow = table.insertRow(-1);
        newRow.insertCell(0).innerText = data[i].subject;
        newRow.insertCell(1).innerText = data[i].credits;

        var cell3 = newRow.insertCell(2);
        var delButton = document.createElement("button");
        delButton.innerText = "削除";
        delButton.onclick = (function(row) {
            return function() {
                table.deleteRow(row.rowIndex);
                updateSum(tableId, sumId, lackId, need);
                saveTableCookie(tableId);
            };
        })(newRow);
        cell3.appendChild(delButton);
    }

    updateSum(tableId, sumId, lackId, need);
}

/*ページ読み込み時に復元*/
window.onload = function() {
    loadTableCookie('subjecttable1', 'sum1', 'lack1', 1);
    loadTableCookie('subjecttable2', 'sum2', 'lack2', 2.5);
    loadTableCookie('subjecttable3', 'sum3', 'lack3', 12);
    loadTableCookie('subjecttable4', 'sum4', 'lack4', 8);
    loadTableCookie('subjecttable5', 'sum5', 'lack5', 10);
    loadTableCookie('subjecttable6', 'sum6', 'lack6', 1);
    loadTableCookie('subjecttable7', 'sum7', 'lack7', 1);
    loadTableCookie('subjecttable8', 'sum8', 'lack8', 2);
    loadTableCookie('subjecttable9', 'sum9', 'lack9', 1);
    loadTableCookie('subjecttable10', 'sum10', 'lack10', 28);
    loadTableCookie('subjecttable11', 'sum11', 'lack11', 30);
    loadTableCookie('subjecttable12', 'sum12', 'lack12', 20);
};