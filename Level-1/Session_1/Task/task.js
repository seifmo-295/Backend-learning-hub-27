/*
 * this code is simulate the a pizza restaurant application                             .
 * it calculate the final bill and applirs some of conditional statements               .
 * using loops and (break) and string methods  it also covers  variables and data types .
 * Arrays , object , function are using also here                                       .
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="Ahmed";
const pizzaFlavor="pepperoni";


// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel=10;     let isPizzaHot=true;         let deliveryAddress="ElMohandessin";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot); 
console.log(typeof deliveryAddress);

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let order_Total="85";    let conver_total_cost=Number(order_Total);
let tip=15;                  let extraTip=Number(true);
let final_cost = conver_total_cost + tip + extraTip;
console.log(final_cost);

// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let pizzaCost=85;
let TotalBill= pizzaCost+tip; 
let minutesWaiting=45+15;
console.log(minutesWaiting); 

if(minutesWaiting%2==0){
    console.log("minutesWaiting is even ");
}
else
{
    console.log("minutesWaiting is odd");
}

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let result1=2+3*4-1;  // output is 13 Because  3*4 is first , then 2+12, then 14-1=13;
let result2=(2+3)*(4-1);  // output is 15 Because  brackets is first precedence ;
console.log("Result 1 : "+result1+"   Result 2 : "+result2);

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot==true && hungerLevel>7)
{
    console.log("open the Door and Sprint");
}
else if(hungerLevel>=5 && hungerLevel<=7)
{
    console.log("walk, you have dignity");
}
else
{
console.log("order sushi next time");
}

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
let Hungery_check=hungerLevel>5;  // statement is true in this statue because hungerlevel=10 

if(hungerLevel>5){
   console.log(" ! Hungery !");     // satement is implement when condaition is true 
}


// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));

// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`studentName: ${studentName}, order :${pizzaFlavor}, TotalBill :${TotalBill},  minutes witing : ${minutesWaiting} `);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppin=["cheese ","chicken ","sushi"];
let order={customer:studentName, flavor: pizzaFlavor, isDelivered: false };

order.isDelivered=true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

function calculateTotal(price,tip){       // this function is return sumation of price and tip
    return price+tip; 
}

let result_sum=calculateTotal(85,15);


const calculateTotalArrow=(price,tip)=> price+tip;

let arrow_result=calculateTotalArrow(85,15);

console.log(result_sum);
console.log(arrow_result);

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stop=["Ahmed","sara","Mona","Tareq"];

for(let i=0; i<stop.length;i++){
  console.log(`Delivering to ${stop[i]} `);
  
  if(stop[i]=="Ahmed")
    break;
  

}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

//? the comments added .  


//  GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
