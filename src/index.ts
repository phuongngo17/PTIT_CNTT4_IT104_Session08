function generic<T>(param:T):T {
    return param
}
generic("1")
generic(1);
generic(true)
//1:kiểu mảng
let number: number[] = [1, 2, 3, 4, 5];
let numbers: Array<number> = [1, 2, 3, 4, 5];
let studentName: Array<string> = ["hoa", "hồng"];
//2:kiểu record (mô tả kiểu dữ liệu của key và value)
//value sẽ là string|number
//key sẽ là string
const user_infor: Record<string, string | number> = {
    name: "Hồng",
    age:20
}
//3:kiểu partial(kiểu tùy chọn)
interface Contact{
    email: string;
    phone:string
}
const partitalUser: Partial<Contact> = {
    email: "hoa@gmail.com",
}
//4:kiểu Readonly:chỉ đọc,hiển thị k cập nhật,chỉnh sửa
interface Score{
    math: number;
    physic:number
}
const scorel: Readonly<Score> = {
    math: 10,  
    physic:5,
}
//5:kiểu Pick:tùy chọn
interface User{
    id: string;
    name: string;
    email: string;
    address: string;
}
let user1: Pick<User, "name" | "address"> = {
    name: "Hoa",
    address:"Hà Nội"
}
//6:Omit loại bỏ một số key không cần thiết
let user2: Omit<User, "address"> = {
    id: "001",
    name: "hoa",
    email:"hoa@gmail.com"
}