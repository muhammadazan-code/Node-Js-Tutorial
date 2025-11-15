// Create two function
function add(a,b) {
    return a + b;
}
function subtract(a,b) {
    return a - b;
}
function multiply(a,b) {
    return a * b;
}

// There are three ways we can exports the function:
// First one is here below
// module.exports  = add;
// module.exports  = subtract;

// Second way
// module.exports = {
//     add, subtract,
// }
// module.exports = {
//  addFn: add,
//  subtractFn: subtract,   
// }
// Third way
exports.add = (a,b) => a+b;
exports.subtract = (a,b) => a-b;