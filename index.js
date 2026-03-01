const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W",
    "X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v",
    "w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*",
    "(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];


function generatePassword(){

    let firstPassBox = document.getElementById("first-password")
    let secondPassBox = document.getElementById("second-password")
    let firstPassword = "";
    let secondPassword = "";
    let passwordLength = 15


    for (let i = 0; i < passwordLength; i++){
        let firstPasswordRandomNum = Math.floor(Math.random() * characters.length)
        let secondPasswordRandomNum = Math.floor(Math.random() * characters.length)

        firstPassword += characters[firstPasswordRandomNum]
        secondPassword += characters[secondPasswordRandomNum]
    }

    secondPassBox.textContent = secondPassword
    firstPassBox.textContent = firstPassword
    console.log(firstPassword)
    console.log(secondPassword)
}
 
// Turi loopint per array pasirinkt random chara prie passwordo ir tada textcontenta padaryt i passworda, turi but 15 charu ilgio