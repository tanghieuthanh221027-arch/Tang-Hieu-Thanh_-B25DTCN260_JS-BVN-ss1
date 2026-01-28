let nameOfBook = prompt("Tên sách : ");
let authorName = prompt("Tên tác giả : ");
let yearOfPublication = Number(prompt("Năm xuất bản : "));
let currentYear = new Date() .getFullYear();
let price = Number(prompt("Giá tiền 1 cuốn : "));
let quantityImported = Number(prompt("Số lượng nhập kho : "));
let randomNumber = Math.floor(Math.random() * 1000) + 1;
let randomNum = Math.floor(Math.random() * 10) + 1;
let authorNameSlice = authorName.slice(0, 3);
let bookID = authorNameSlice.trim().toUpperCase() + yearOfPublication + "-" + randomNumber;
let ageOfBook = currentYear - yearOfPublication;
let total = price * quantityImported;

console.log("--- PHIẾU NHẬP KHO ---");
console.log(
    `
    Mã sách : ${bookID}
    Tên sách : ${nameOfBook}
    Tác giả : ${authorName.toUpperCase()}
    Năm xuất bản : ${yearOfPublication}
    Tuổi sách : ${ageOfBook}
    Tổng giá trị : ${total} VNĐ
    Ngăn kệ gợi ý : Kệ số ${randomNum}
`);