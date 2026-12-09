/*
* Part 0 - The Buggy JavaScript
 function calculate_order_Total( items, discount){
let total =0;

for(let i=0; i<items.length;i++){
total+=items[i].price*items[i].quantity;
}
return total-discount;


}

const order={
customer:"Layla",
items:[
{price:"250 EGP", quantity: 2 }, {price:100, quantity:1 }
]

};

console.log(calculate_order_Total(order.items,"50"));
console.log(order.shippingAddress.city);
  
 */

// ============================================================
// Part 1 - Add Types
// ============================================================
 function calculate_Order_Total(items:{price:number,quantity:number}[],discount:number):number{
  let total:number=0;
for(let i=0;i<items.length;i++){
total+=items[i].price*items[i].quantity;

}
return total-discount;
 }
 
/*

const order ={
  customer :"layla",
  items :[{ price: "250 EGP", quantity: 2 }, { price: 100, quantity: 1 }]
 }
 console.log(calculateOrderTotal(order.items, 50));
 console.log(order.shippingAddress.city);

 */



// ============================================================
// Part 2 - Order Status
// ============================================================
type orderStatus="pending"|"shipped"|"delivered"|"cancelled";

function canCancelOrder( status:orderStatus):boolean{
if(status==="pending"||status==="shipped"){
    return true;
}

return false;

}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));

// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================
type warehouseBin=[number,number];
let bin:warehouseBin=[4,12];
console.log(bin);

// let bin2:warehouseBin=[12,"A"];


// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product{
id:string;
name:string;
price:number;
costPrice:number;
}

interface OrderItem{
product:Product;
quantity:number;
}

interface Order{
id:string;
customer:string;
items:OrderItem[];
status:orderStatus;
shippedAt?:string;
readonly createdAt:string;
}

// b) Create some data //
let product:Product={
id:"101",
name:"laptop",
price:20000,
costPrice:15000
};

let pendingOrder:Order={
id:"1",
customer:"layla",
items:[{product:product, quantity:2}],
status:"pending",
createdAt:new Date().toISOString(),
};


// c) Ship it //
pendingOrder.status="shipped";
pendingOrder.shippedAt=new Date().toISOString();
console.log(pendingOrder);

 //pendingOrder.status="refunded";


// d) Test `readonly` //

//pendingOrder.createdAt="2020-01-01";

// e) Update the total function //

/*
function calculate_Order_Total(items:{price:number,quantity:number}[],discount:number):number{
  let total:number=0;
for(let i=0;i<items.length;i++){
total+=items[i].price*items[i].quantity;

}
return total-discount;
 }

*/

function calculateOrder_Total(items:OrderItem[],discount:number=0):number{
let total:number=0;

 for (let i = 0; i < items.length; i++) {
      total +=items[i].product.price * items[i].quantity;
    }
return total-discount;

}
console.log(calculateOrder_Total(pendingOrder.items));


// ============================================================
// Part 5 - Type Narrowing
// ============================================================
function findproductByid(id:string|number):Product|undefined{

const searchid=typeof id==="number"?String(id):id;
const products:Product[]=[product];
    return products.find(p=>p.id===searchid);
}

const num1=findproductByid("101");
const num2=findproductByid(101);

if(num1){
console.log("Product found: ", num1.name);

}
else {
console.log("product not found");

}


// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items :T[]):T|undefined{
    return items[0];
}
console.log(getFirst([1,2,3]));
console.log(getFirst(["a","b","c"]));
console.log(getFirst(pendingOrder.items));


interface Api_Response<T> {
  data: T;
  message: string;
}
let response1: Api_Response<Order> = {
  data: pendingOrder,
  message: "Order return successfully"
};
let response2: Api_Response<Product> = {
  data: product,
  message: "Product return successfully"
};

// response1.data="error";


// ============================================================
// Part 7 - Utility Types
// ============================================================

type Newproduct=Omit<Product,"id">;
type productPreview=Pick<Product,"id"|"name">;
type  ProductUpdate= Partial<Omit<Product,"id">>;
type  PublicProduct= Omit<Product,"costPrice">;

 const new_Product:Newproduct= {
    name: "charger",
    price: 5000,
    costPrice: 3000
};
const product_preview :productPreview= {
    id: "102",
    name: "laPtop"
};

const Product_Update :ProductUpdate= {
    price:15000
}

const Public_Product:PublicProduct = {
    id: "102",
    name: "Laptob",
    price: 20000
    
}


console.log(new_Product);
console.log(product_preview);
console.log(Product_Update);
console.log(Public_Product);

function createProduct(input:Newproduct):Product{

return{
id:Date.now().toString(), 
...input  

};
}

let CreateProduct=createProduct(new_Product);
console.log(createProduct);


function updateProduct(product: Product, changes: ProductUpdate): Product {
    return {
        ...product,
        ...changes
    };
}

let originalProduct: Product = {
    id: "102",
    name: "Pc",
    price: 25000,
    costPrice: 17000
};

let updatedProduct = updateProduct(originalProduct, {
    price: 14000
});
console.log("Original:", originalProduct);
console.log("Updated:", updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    let { costPrice, ...publicData } = product;

    return publicData;
}
let public_Result = toPublicProduct(originalProduct);
console.log(public_Result);




// console.log(public_Result.costPrice);







