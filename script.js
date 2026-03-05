
// // variables
let name = "Mohamed"
// console.log (name)


// const  age = 20
// console.log (age)

// var country = "Kenya"
// console.log  (country)



// // string
// let subject = "info"
// console.log(subject)

// // number
// let number = 10
// console.log (number) 

// // boolean
// let learning = true
// let completed = false
// console.log(learning)
// console.log(completed)

// p = 20<15
// console.log(p)

// // null
// // let empty = null
// // console.log (empty)

// let k = undefined ;
// console.log (k)

// let l = null
// console.log(l)
// k==l
// console.log(k==l)



// const car = {
//     model:"cx5",
//     year:2025,
//     color :"silver" 

// };

// console.log(car)
// console.log(typeof car)

// let course = {
//     levelOfStudy: "four years",
//     contactHours:"three hours",
//     award: "degree"

// }

// console.log(course)
// console.log(course.award)


// const languages = ["english","somali", "arabic","kiswahili","german","french",25,35,]
// console.log(languages)
// console.log(languages[3])
// console.log(languages.indexOf("german"))
// console.log(languages.length)

// console.log(languages)
// languages.pop(35);
// console.log(languages)

// languages.push('arabic');
// console.log(languages)

// languages.unshift("spanish");
// console.log(languages)

// languages.shift("spanish");
// console.log(languages);



// // let array  = ['Toyota','BMW', 'Audi'];
// // console.log (array) 

// // let fruits = ["apple","banana","mango"];
// // console.log (fruits)

// // fruits.push ("apple");
// // console.log (fruits)

// // fruits.pop("apple");
// // console.log(fruits)


// // fruits.unshift("banana");
// // console.log(fruits)

// // fruits.shift("banana");
// // console.log(fruits)

// // arithmetic operators
// let a = 100
// let c = 10
// console.log(a-c)

// let d = 25
// d+=4
// console.log(d)


// console.log(Math.pow(2,3))

// let f = 40
// f-=10
// console.log(f)

// let g = 40
// g*=10
// console.log(g) 

// let h = 40
// h/=10
// console.log(h)

// let j = 40
// j%=3
// console.log(j)
 
// let v = 4
// v**=5
// console.log(v);

// let num1 = 40
// let num2 = 20
// console.log(num1<num2)

// let num3 = 40
// let num4 = 10
// console.log(num3>=num4)


// let canDrive = 19
// console.log((canDrive>=17) ? "You can drive" : "You cannot drive")

// let age1 = 31;
// if(age1 >= 35){
//     console.log("You can be president for the republic of Kenya")
// }else{
//     console.log("you cannot rule kenya")
// }



// let hour = 20;
// if (hour <=12){
//    console.log("Good morning")
// }
// else if (hour >=12 && hour <=16){
//     console.log("good afternoon")
// }
// else if (hour >=16 && hour <=19){
//     console.log("good evening")
// }else {
//     console.log("good night")
// }
    
    

// let passmark = 40
// if (passmark >=70){
//     console.log("Distinction")
// }else if (passmark <=60){
//   console.log("credit")
// }else if (passmark <=50){
//     console.log("pass")

// }else {
//    console.log("fail")
// }  


// let age2 = 18
// let country2 = "kenya"
// if(age>=18){
//     if(country ==="kenya"){
//         console.log("you can drive")
//     }
//     else{
//         console.log("you are a minor")
//     }
// }


// let day = 5;
// let dayName;

// switch (day){
//     case 1:
//     dayName = "today is monday"
//     break;


//      case 2 :
//         dayName = "today is tuesday"
//         break;
//      case 3 :
//             dayName = "today is wednesday"
//             break;
//      case 4:
//           dayName = "today is thursday"
//           break;
//      case 5:
//          dayName = "today is friday"
//          break;
//      default:
//         text = "tomorrow is a weekend day"
// };
// console.log(dayName)


// let unit = 5
// let unitName;

// switch (unit) {
//     case 1:
//      unitName = "chemistry"
//      break;

//     case 2 :
//         unitName = "maths"
//         break;
//     case 3 :
//         unitName = "english"
//         break;
//     case 4 :
//         unitName = "biology"
//         break;
//     case 5 :
//         unitName = "computer"
//         break;

//     case 6 :
//         unitName = "history"
//         break;
//     case 7 :
//         unitName = "arabic"
//         break;
//     default:
//         text = "the other is business studies"
// };
// console.log(unitName)



let day1 = "thursday";
switch (day1) {
    case 'monday':
    console.log("6 am");
    break;


    case "tuesday":
    console.log("7.30 am");
    break;

    case "wednesday":
    console.log("8.am");
    break;
    
    

    case "thursday":
        console.log("8 am");
        
    case "friday":
    console.log("8 am");
    break;

    default:
        console.log("its weekend or holiday")
};



let i =0
for (i = 0; i<=10; i++ ){
    console.log("loop finished" +i)
};

let k = 1
for (k = 1; k<=15; k++ ){
    console.log("loop completed" +k)
};

let student= 0;
for (student = 1;student <=100;student ++){
    console.log("student"+student+"Admitted")
}

let count = 0
while(count<=1000){
    console.log("count is"+ count);
    count ++;
}

let unit = 1
while(unit <=11){
    console.log("unit is" + unit);
    unit ++;
}

let l = 17
do{
    console.log("l is "+l);
    l++;

}while (l<=19)

const laptops = ["dell","hp","lenovo","macbook"];
for (let name of laptops){
    console.log(name)
}

let course = {
    name: "cyber security",
    level: "advanced",
    duration: "6months"
}
for (let unit in course){
    console.log(unit +":" + course[unit])
}
// function declaration
function greetUser(name){
   console.log(`ASC ${name} welcome back`)
}
greetUser("mohamed")
greetUser("sharma")


function addNumber(c,d){
    return c+d

}
result= addNumber(6,9)
console.log(result)

const name = function(b,c){
    return b%c

}
let outcome =name(12,4)
console.log(outcome)

// arrow function
const myLevel= (level)=>{console.log(`your level is ${level}`)};myLevel("masters")


// // // let myBooks = [
// // //     "heroes of the nation",
// // //     "parliament of owls",
// // //     "48 laws power",
// // //     "the art of power",
// // //     "think big",
// // //     "impossible is possible"

// // // ]

// // // function showBooks (){
// // //     console.log("list of books available");
// // //     for (book of myBooks){
// // //         console.log(book)
// // //     }

// // // }
// // // showBooks(myBooks)
// // // // 
// // let book={
//     name:"48 laws of power",
//     author:"robert",
//     year:2023,
//     edition:"fourth edition"
// // }

// function bookInfo(){
//     console.log("Specific Book Information")
//     for(let book1 in book){
//         console.log(book1 + ":" + book[book1])
//     }
// }
// bookInfo();

// function greetClient(client){
//     let timeOfDay = 24
//     if(timeOfDay <=12){
//         console.log("good morning")
//     }

// console.log(`greetings ${client}`)
// }
// greetClient();

function filterPassedStudents(students){
    return students.filter(student => student.grade >=60);
}

const studentList = [
    {name: "Ahmed", grade:80},
    {name: "Amina", grade:45},
    {name: "Hassan", grade:65},
];

console.log(filterPassedStudents(studentList));

function filterNamesCharachter(names){
    return names.filter(student=>student.length >=6)
}
const studentNames=[
    "fatuma",
    "abdihakim",
    "abdibasit",
    "amin",
    "mohamed"
]

console.log(filterNamesCharachter(studentNames))


function findEmployee(employees, id) {
    return employees.find (emp => emp.id === id);
}

const employees = [
    {id: 1, name: "abdi", position: "Manager"},
    {id: 2, name: "Halima", position: "Designer"},
    {id: 3, name: "omar", position:"Developer"},
];

console.log(findEmployee(employees, 1));


function listCities(cities){
    console.log("Popular Cities:");
    cities.forEach((city, index) => {
        console.log(`${index +1}. ${city} `);
    });
}

const myCities = ["Nairobi", "Mombasa","Kisumu"];
listCities(myCities);


























// // let person2 ={
// //     age:20,
// //     weight:25,
// //     name:"shariff"


// // };
// // console.log (person2)

// // console.log(person2.weight)

// // Function declaration
// function brand(){
//       console.log("Toyota")
// }
// brand();

// // Function expression
// const mohamed = function(){
//     console.log("Hello brother")
// };
// mohamed();
  
// // Arrow function
// const tech =()=>{
//     console.log("tech")
// };
// tech();

// // const operation=(x,y)=>{
// //     console.log(20+15)
// // };
// // operation() ;


// // // Parametrized function
// // function sum (x,y){
// //     console.log(10+10)
// // };
// // sum();







//  function multiply (x,y) {
//     return x * y;
//  };

//  function square(a) {
//     return a * a;
//  }
//  console.log(multiply(4,4));
//  console.log(square(6));

 

 
 



//  function celciusToFahrenheit(celcius){
//     return (celcius* 9/5) +32;
//  }
//  console.log(celciusToFahrenheit(25));



// function isEven (num) {
//     return num % 2 === 0 ? "Even" : "Odd";
// }
// console.log(isEven(30));
// console.log(isEven(5));


// function isOdd (num){
//     return num % 4 === 0 ? "Odd" : "Even"
// }

// function largerNumber(a,b) {
//     if (a > b) {
//         return a + "is larger";
//      } else if (b > a) {
//         return b + "is larger";
//      } else {
//         return "Both numbers are equal"
//      }
//     };
//     console.log(largerNumber(20,15));
    
//     console.log(largerNumber(15,15));


//     function checkNumber(num) {
//         if (num > 0) {
//             return "Positive";
//         } else if (num < 0) {
//             return "Negative";
//         } else {
//             return "Zero";
//         }
//     };

//     console.log(checkNumber(4));
//     console.log(checkNumber(-5));
//     console.log(checkNumber(0));


//     for (let numeral =1; numeral <=15 ; numeral++){
//         console.log ("loop complete");
//     }

//   //while loop
//     let y = 2;
//     while (y  <=7 ) {
//         console.log("complete", y);
//         y++;
//     }

//     // do-while
//     let x = 1;
//     do {
//         console.log(x);
//         x++;
//     } while (x <= 6);



//     let b = 15;
//     do {
//         console.log(b);
//         b++;
//     } while (b <= 45);

//     // for in loops
//     const person = {
//         name: "Ali",
//         age: 25,
//         city: "Nairobi"
//     };


//     for (let key in person) {
//         console.log(key,":", person [key]);
//     }
    


//     const person3 ={
//        name: "shucayb",
//        occupation: "student",
//        residence:"garissa",
//     }

//     for (let key in person3){
//         console.log(key, ":",person3 [key]);
//     }


// //for of
// const fruits1 = ["apple", "banana", "cherry"];

// for (let fruit1 of fruits1){
//     console.log(fruit1);
// }


// const people = ["hassan", "mohamed", "khalid"];
// for (let name of people){
//     console.log(name)
// }
            
        

    
    
            
        
    










