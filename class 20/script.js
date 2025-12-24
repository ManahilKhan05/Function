// TASK 1

function date(){
    var time = new Date()
    console.log(time)
}
date()

// TASK 2

function greet(firstName, lastName){
  var firstName = "Manahil"
  var lastName = "Khan"
  console.log("Hello!" + " " + firstName + " " + lastName + "!")
}
greet()

// Task 3 

function add(){
  var num1 = +prompt("Enter first number:")
  var num2 = +prompt("Enter second number:")
  return num1 + num2
}
console.log(add())

// TASK 4

function calculate(num1, num2, operator){

  var num1 = +prompt("Enter first number:")
  var num2 = +prompt("Enter second number:")
  var operator = prompt("Enter an operator:")

  if(operator === "+"){
    result = num1 + num2
  }
 else if(operator === "-"){
    result = num1 - num2
  }
   else if(operator === "*"){
    result = num1 * num2
  } 
  else if(operator === "/"){
    result = num1 / num2
  }
   else{
    result = "Invalid operator"
  }

  return result
}

console.log(calculate())

// TASK 5

function square(num){

  var num = 5

  return num * num
}
console.log(square())

// TASK 6

function factorial(num){

    var result = 1

    for (let i = 1; i <= num; i++){
    result = result * i
  }

  return result

}
console.log(factorial(4))

// TASK 7

function counting(start, end){

  for (let i = start; i <= end; i++){
    console.log(i)
  }
}
console.log(counting(1,10))

// TASK 9
// i)

 function rectangle(width, height){
    return width * height;
}

var area1 = rectangle(10, 5)
console.log( "Arguments as values :" + " " + area1)

// ii)

function rectangle(width, height){
    return width * height;
}

var width = 8
var height = 6
var area2 = rectangle(width, height)

console.log( "Arguments as variables :" + " " + area2)

// TASK 11

function capitalize(str){
  var words = str.split(" ")
  var result = ""

  for (let i=0; i<words.length; i++){
    var word = words[i]
    
    if (i > 0){
      result += " "
    }
    result += word[0].toUpperCase() + word.slice(1)
  }
  return result
}

console.log(capitalize("the quick brown fox"))

// TASK 12

function longest(str){
    
    var words = str.split(" ")
    var longestWord = words[0]
    
    for (let i = 1; i < words.length; i++){
        if(words[i].length > longestWord.length) {
            longestWord = words[i]
        }
    }
    
    return longestWord;
}

console.log(longest("Web Development Tutorial"))

// TASK 13

function counting(str, letter) {
    var count = 0

    for (let i = 0; i < str.length; i++){
        if (str[i] === letter){ 
            count++
        }
    }

    return count

  }
console.log(counting("JSResourceS.com","o"))

// TASK 14
// i)

function circum(radius){
    var circumference = 2 * 3.14 * radius
    console.log("The circumference is " + " " + circumference)
}

// ii)

function circle(radius){
    var area = 3.14 * radius * radius
    console.log("The area is " + " " + area)
}
circle(5)
circum(5)












