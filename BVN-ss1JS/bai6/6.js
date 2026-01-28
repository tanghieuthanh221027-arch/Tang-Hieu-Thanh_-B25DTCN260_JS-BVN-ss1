let nameOfBook=prompt("Nhập tên sách : ");
let nameTrim=nameOfBook.trim();
let serialBook=Number(prompt("Số thứ tự của sách trong thư viện : "));

let bookCode="LIB" + "-" + nameTrim.toUpperCase() + "-" + serialBook 

console.log("Tên sách gốc : " + nameOfBook);
console.log("Mã sách sau chuẩn hóa là : " + bookCode);
