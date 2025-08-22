import bcrypt from 'bcryptjs'; //import thư viện bcryptjs
import db from '../models/index'; //import database
import { where } from 'sequelize'; //thưat toán hash password

const salt = bcrypt.genSaltSync(10); //thưat toán hash password
let createNewUser = async (data) => { //hàm tạo user với tham số data
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luồng
        try {
            let hashPasswordFromBcrypt = await hashUserPassword(data.password);
            await db.User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId
            });
            resolve('OK create a new user successfull'); //console.log('data from service');
            //console.log(data) //log dữ liệu từ bên data
            //console.log(hashPasswordFromBcrypt);
        } catch (e) {
            reject(e)
        }
    })
}

module.exports = {
    createNewUser: createNewUser
}
let hashUserPassword = (password) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luồng
        try {
            let hashPassword = await bcrypt.hashSync("B4c0/\/", salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e);
        }
    })
}
let getAllUser = () => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo
        try {
            let users = db.User.findAll({
                raw: true, //hiển dữ liệu gốc
            });
            resolve(users); //hàm trả về kết quả
        } catch (e) {
            reject(e)
        }
    })
}
let getUserInfoById = (userId) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo
        try {
            let user = await db.User.findOne({
                where: { id: userId }, //query điều kiện cho tham số
            });
            if (user) {
                resolve(user); //hàm trả về kết quả
            } else {
                resolve([]); //hàm trả về kết quả rỗng
            }
        } catch (e) {
            reject(e);
        }
    })
}
let updateUser = (data) => {
    return new Promise(async (resolve, reject) => { //dùng Promise
        try {
            let user = await db.User.findOne({
                where: { id: data.id } //query điều kiện cho tham số
            });
            if (user) {
                user.firstName = data.firstName;
                user.lastName = data.lastName;
                user.address = data.address;
                await user.save();
                //lấy danh sách user
                let allusers = await db.User.findAll();
                resolve(allusers);
            } else {
                resolve(); //hàm trả về kết quả rỗng
            }
        } catch (e) {
            reject(e)
        }
    })
}
let deleteUserById = (userId) => {
    return new Promise(async (resolve, reject) => { //dùng Promise
        try {
            let user = await db.User.findOne({
                where: { id: userId }
            });
            if (user) {
                user.destroy();
            }
            resolve(); //là return

        } catch (e) {
            reject(e);
        }
    })
}
module.exports = { //xuất hàm ra bên ngoài
    createNewUser: createNewUser,
    getAllUser: getAllUser,
    getUserInfoById: getUserInfoById,
    updateUser: updateUser,
    deleteUserById: deleteUserById
}