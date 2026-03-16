let maNVinput = document.getElementById("maNV");
let soDTinput = document.getElementById("soDT");
let emailinput = document.getElementById("email");
let hoTeninput = document.getElementById("hoTen");
let TKinput = document.getElementById("taiKhoan");
let namSinhinput = document.getElementById("namSinh");

let saveButton = document.getElementById("saveBtn");
saveButton.onclick = function (event) {
  let maNV = maNVinput.value;
  let soDT = soDTinput.value;
  let email = emailinput.value;
  let nameEmployee = hoTeninput.value;
  let TK = TKinput.value;
  let year = namSinhinput.value;
  if (
    maNV.trim() == "" ||
    soDT.trim() == "" ||
    email.trim() == "" ||
    nameEmployee.trim() == "" ||
    TK.trim() == "" ||
    year.trim() == ""
  ) {
    alert("Vui lòng nhập đủ thông tin");
    event.preventDefault();
    return false;
  }

  if (!/^\d{10}$/.test(soDT)) {
    alert("Số điện thoại không hợp lệ");
    event.preventDefault();
    return false;
  }

  if (!email.includes("@")) {
    alert("Email không hợp lệ");
    event.preventDefault();
    return false;
  }

  let nameRegex = /^[A-Za-zÀ-ỹ\s]+$/;
  if (
    !nameRegex.test(nameEmployee) ||
    nameEmployee.length < 2 ||
    nameEmployee.length > 50
  ) {
    alert("Tên không hợp lệ (chỉ chứa chữ cái, từ 2-50 ký tự)");
    event.preventDefault();
    return false;
  }

  if (TK.length < 5 || /\s/.test(TK)) {
    alert("Tài khoản phải có ít nhất 5 ký tự và không chứa khoảng trắng");
    event.preventDefault();
    return false;
  }

  let yearNum = parseInt(year);
  let currentYear = new Date().getFullYear();
  if (isNaN(yearNum) || yearNum < 1900 || yearNum > currentYear) {
    alert("Năm sinh không hợp lệ");
    event.preventDefault();
    return false;
  } else {
    let Employee = {
      maNV: maNV,
      soDT: soDT,
      email: email,
      name: nameEmployee,
      TK: TK,
      year: year,
    };

    let currentData = localStorage.getItem("employee");
    let newData = currentData ? JSON.parse(currentData) : [];

    let isDuplicate = newData.some((emp) => emp.maNV === maNV);
    if (isDuplicate) {
      alert("Mã nhân viên đã tồn tại, vui lòng nhập mã khác");
      event.preventDefault();
      return false;
    }

    if (currentData == null) {
      newData.push(Employee);
    } else {
      newData = JSON.parse(currentData);
      newData.push(Employee);
    }
    localStorage.setItem("employee", JSON.stringify(newData));
  }
  window.location.href = "../BanNV/index.html";
};
