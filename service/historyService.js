const loginHistory = require("../data/loginHistory");

function getAllLoginHistory() {
    return {
        total: loginHistory.length,
        data: loginHistory
    }
} 

function getHistoryByUsername(username) {
    let result = []

    for(let i = 0; i < loginHistory.length; i++){
        if(loginHistory[i].username === username){
            result.push(loginHistory[i])
        }
    }
    
    return {
        total: result.length,
        data: result
    }
}

function getHistoryByStatus(success){
    let result = []

    for(let i = 0; i < loginHistory.length; i++){
        if(loginHistory[i].success === success){
            result.push(loginHistory[i])
        }
    }
    
    return {
        total: result.length,
        data: result
    }
}



module.exports = { 
    getAllLoginHistory,
    getHistoryByUsername,
    getHistoryByStatus
};