let usuario = {
    username: "juanperez",
    password: "securepassword123"
}
console.log(usuario['username']);


function damePass() {
    return usuario['password'];
}

const PI = 3.1416;
let nombre = usuario['username']
console.log(damePass());

export default PI //*1
export {damePass, nombre} //*2