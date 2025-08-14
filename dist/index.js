function generic(param) {
    return param;
}
generic("1");
generic(1);
generic(true);
//1:kiểu mảng
let number = [1, 2, 3, 4, 5];
let numbers = [1, 2, 3, 4, 5];
let studentName = ["hoa", "hồng"];
//2:kiểu record (mô tả kiểu dữ liệu của key và value)
//value sẽ là string|number
//key sẽ là string
const user_infor = {
    name: "Hồng",
    age: 20
};
const partitalUser = {
    email: "hoa@gmail.com",
};
const scorel = {
    math: 10,
    physic: 5,
};
let user1 = {
    name: "Hoa",
    address: "Hà Nội"
};
//6:Omit loại bỏ một số key không cần thiết
let user2 = {
    id: "001",
    name: "hoa",
    email: "hoa@gmail.com"
};
