const users = require("../data/users");
const loginHistory = require("../data/loginHistory");

function login(username, password) {

    // 1. validasi input
    if(!username || !password){
        return {
            statusCode: 400,
            success: false,
            message: "Username atau password tidak boleh kosong"
        };
    }

    // 2. cari user
    let foundUser = null;
    for(let i = 0; i < users.length; i++){
        if(users[i].username === username){
            foundUser = users[i];
            break;
        }
    }

    // user tidak ditemukan
    if(foundUser === null){
        loginHistory.push({
            username,
            success: false,
            reason: "user tidak ditemukan",
            time: new Date()
        });

        return {
            statusCode: 401,
            success: false,
            message: "Username atau password salah"
        };
    }

    // 3. cek locked
    if(foundUser.locked){
        return {
            statusCode: 403,
            success: false,
            message: "Akun terkunci"
        };
    }

    // 4. cek password
    if(foundUser.password !== password){
        foundUser.attempts += 1;

        if(foundUser.attempts >= 3){
            foundUser.locked = true;
        }

        loginHistory.push({
            username,
            success: false,
            reason: "password salah",
            time: new Date()
        });

        return {
            statusCode: 401,
            success: false,
            message: "Username atau password salah"
        };
    }

    // 5. sukses
    foundUser.attempts = 0;

    loginHistory.push({
        username: foundUser.username,
        success: true,
        reason: "login berhasil",
        time: new Date()
    });

    return {
        statusCode: 200,
        success: true,
        message: "Login berhasil",
        user: foundUser.username
    };
}

module.exports = { login };