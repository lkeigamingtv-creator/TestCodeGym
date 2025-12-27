let khosach = [];

function themsach() {
    let mael = document.getElementById("masach");
    let tenel = document.getElementById("tensach");
    let tacgiael = document.getElementById("tacgia");
    let namxbel = document.getElementById("namxb"); 
    let giael = document.getElementById("giasach");
    if(!mael.value || !tenel.value || !tacgiael.value || !namxbel.value || !giael.value) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if(Number(giael.value) <= 0 || Number(namxbel.value) <= 0) {
        alert("Năm xuất bản và Giá sách phải là số dương!");
        return;
    }

    let sachmoi = {
        masach: mael.value,
        tensach: tenel.value,
        tacgia: tacgiael.value,
        namxb: namxbel.value,
        giasach: Number(giael.value)
    };    
    khosach.push(sachmoi);

    mael.value = "";
    tenel.value = "";
    tacgiael.value = "";
    namxbel.value = "";
    giael.value = "";
    mael.focus(); 

    hienthi();
}

function xoasach(index) {
    if(confirm("Bạn có chắc muốn xóa cuốn sách này không?")) {
        khosach.splice(index, 1);
        hienthi();
    }
}

function hienthi() {
    let rows = "";
    for(let i = 0; i < khosach.length; i++) {
        let s = khosach[i];
        rows += `
        <tr class="hover:bg-gray-50">
            <td class="border p-2 text-center">${i + 1}</td>
            <td class="border p-2">${s.masach}</td>
            <td class="border p-2 font-semibold text-blue-600">${s.tensach}</td>
            <td class="border p-2 text-center">${s.tacgia}</td>
            <td class="border p-2 text-center">${s.namxb}</td>
            <td class="border p-2 text-right text-red-500 font-bold">${s.giasach.toLocaleString()} VND</td>
            <td class="border p-2 text-center">
                <button onclick="xoasach(${i})" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700">Xóa</button>
            </td>
        </tr>`;
    }
    document.getElementById("noihienthi").innerHTML = rows;
    
    let thongkeel = document.getElementById("thongke");
    if(thongkeel) {
        thongkeel.innerHTML = `Tổng số sách hiện có: <span class="text-blue-700">${khosach.length}</span>`;
    }
}