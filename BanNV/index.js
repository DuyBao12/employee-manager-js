let maNVinput = document.getElementById("maNV");
let soDTinput = document.getElementById("soDT");
let emailinput = document.getElementById("email");
let hoTeninput = document.getElementById("hoTen");
let TKinput = document.getElementById("taiKhoan");
let namSinhinput = document.getElementById("namSinh");

let employeeContainer = document.getElementById("employeeContainer");

let storedData = localStorage.getItem("employee");
let employee;
if (storedData == null) {
  employee = [];
} else {
  employee = JSON.parse(storedData);
}

function createUserHTML(data) {
  let employeesInfo = "";
  data.forEach((item, index) => {
    let employeeInfo = `
    <tr id="${index + 1}">
      <td>${index + 1}</td>
      <td>${item.maNV}</td>
      <td>${item.soDT}</td>
      <td>${item.email}</td>
      <td>${item.name}</td>
      <td>${item.TK}</td>
      <td>${item.year}</td>
      <td class="delete-btn"><img src="./icon/trash-solid.png" alt="icon"></td>
    </tr>
    `;
    employeesInfo = employeesInfo + employeeInfo;
  });
  employeesInfo = `
    ${employeesInfo}
  `;
  employeeContainer.innerHTML = employeesInfo;
}
createUserHTML(employee);
let searchBtn = document.getElementById("searchBtn");
searchBtn.onclick = function (event) {
  const inputValue = document.getElementById("searchInput").value;
  const searchKey = inputValue.trim().toLowerCase();
  let filteredEmployeeData = employee.filter((item) =>
    item.maNV.toLowerCase().includes(searchKey),
  );
  createUserHTML(filteredEmployeeData);
  select();
};

let selectedIndex = null;
let update = document.getElementById("update");
function select() {
  let rows = employeeContainer.getElementsByTagName("tr");
  for (let i = 0; i < rows.length; i++) {
    let row = rows[i];
    row.onclick = function () {
      if (target.closest(".delete-btn")) {
        return;
      }

      let employeeID = parseInt(row.getAttribute("id")) - 1;
      let employeeClickedData = employee[employeeID];

      maNVinput.value = employeeClickedData.maNV;
      soDTinput.value = employeeClickedData.soDT;
      emailinput.value = employeeClickedData.email;
      hoTeninput.value = employeeClickedData.name;
      TKinput.value = employeeClickedData.TK;
      namSinhinput.value = employeeClickedData.year;

      selectedIndex = employeeID;
    };
  }
}

update.onclick = function () {
  if (selectedIndex !== null) {
    employee[selectedIndex] = {
      maNV: maNVinput.value,
      soDT: soDTinput.value,
      email: emailinput.value,
      name: hoTeninput.value,
      TK: TKinput.value,
      year: namSinhinput.value,
    };
    localStorage.setItem("employee", JSON.stringify(employee));
    createUserHTML(employee);
    selectedIndex = null;
    select();
    resetInputs();
  } else {
    alert("Vui lòng chọn một nhân viên trước khi sửa");
  }
};

function resetInputs() {
  maNVinput.value = "";
  soDTinput.value = "";
  emailinput.value = "";
  hoTeninput.value = "";
  TKinput.value = "";
  namSinhinput.value = "";
}
function del() {
  employeeContainer.addEventListener("click", function (event) {
    if (event.target.closest(".delete-btn")) {
      event.stopPropagation();
      let row = event.target.closest("tr");
      let rowIndex = row.rowIndex - 1;
      employee.splice(rowIndex, 1);
      localStorage.setItem("employee", JSON.stringify(employee));
      createUserHTML(employee);
      select();
    }
  });
}
select();
del();
