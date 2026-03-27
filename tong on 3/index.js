let employees = [
    {    
        id: 1,
        name: "Nguyễn Văn An",
        data: "12/05/1990",
        email: "an.nguyen@company.vn",
        location:"12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
        id: 2,
        name: "Trần Thị Bích",
        data: "23/08/1995",
        email:  "bich.tran@company.vn",
        location:"45 Nguyễn Huệ, Quận 1, TP. HCM",
    },
    {
        id: 3,
        name: "Lê Minh Cường",
        data: "03/11/1988",
        email:  "cuong.le@company.vn",
        location: "78 Trần Phú, Hải Châu, Đà Nẵng",
    },
    {
        id: 4,
        name: "	Phạm Thị Dung",
        data:"27/03/2020",
        email:  "dung.pham@company.vn",
        location: "23 Lê Lợi, Vũng Tàu",
    },
    {
        id: 5,
        name: "Hoàng Văn Em",
        data:"09/07/1997",
        email:  "em.oang@company.vn",
        location: "56 Điện Biên Phủ, Bình Thạnh, TP. HCM",
    },
    {
        id: 6,
        name: "Vũ Thị Phương",
        data: "30/12/1991",
        email: "phuong.vu@company.vn",
        location: "9 Pasteur, Quận 3, TP. HCM",
    },
    { 
        id: 7,
        name: "Đặng Quang Huy",
        data:"14/04/1999",
        email: "huy.dang@company.vn",
        location:"34 Lê Văn Lương, Thanh Xuân, Hà Nội",
    },
];

const list = JSON.parse(localStorage.getItem("employees")) || [];

let nextId = 8;
let nextSTT = 0;
let indexEdit = null;

const tableBody = document.querySelector("#tableBody");
console.log(tableBody);
const form = document.querySelector("#form");
console.log(form);
const inputName = document.querySelector("#inputName");
const inputDob = document.querySelector("#inputDob");
const inputEmail = document.querySelector("#inputEmail");
const inputAddress = document.querySelector("#inputAddress");

const renderData = () => {
  let newRender = ` `;
  list.forEach((employee, index) => {
    newRender += `
    <tr>
        <td>${employee.id}</td>
        <td class="td-name">${employee.name}</td>
       <td>${employee.date}</td>
        <td class="td-email">${employee.email}</td>
        <td>${employee.address}</td>
        <td>
          <div class="td-actions">
            <button onclick="handleEdit(${index})" class="btn btn-sm btn-edit">✏ Sửa</button>
            <button onclick="handleDelete(${index})" class="btn btn-sm btn-delete">✕ Xóa</button>
          </div>
        </td>
    </tr>
    `;
    tableBody.innerHTML = newRender;
  });
};
renderData();

form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  let format = true;
  let employee = {
    id: nextId++,
    name: inputName.value,
    date: inputDob.value,
    email: inputEmail.value,
    address: inputAddress.value,
  };
  console.log(indexEdit);
  if (indexEdit) {
    console.log("kooko");
    list[indexEdit] = employee;
  } else if (format) {
    list.unshift(employee);
  }

  console.log(list);
  localStorage.setItem("list", JSON.stringify(list));
  renderData();
});

const handleDelete = (index) => {
  const isConfirm = confirm(
    `Bạn có chắc chắn muốn xóa người dùng tên là: ${list[index].name}`,
  );

  if (isConfirm) {
    list.splice(index, 1);
    localStorage.setItem("list", JSON.stringify(list));
    renderData();
  }
};

const handleEdit = (index) => {
  btnSubmit.textContent = "Cập nhật";
  indexEdit = index;
  console.log(indexEdit);
  inputName.value = list[index].name;
  inputDob.value = list[index].date;
  inputEmail.value = list[index].email;
  inputAddress.value = list[index].address;
};
