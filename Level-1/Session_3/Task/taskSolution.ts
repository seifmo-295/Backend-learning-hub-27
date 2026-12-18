/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

function cookRice() {
  console.log("Rice starting...");
  let sum = 0;
  for (let i = 0; i < 500_000_000; i++) {
    sum += i;
  }
  console.log("Rice done!");
}



// Non-blocking version

function cookRiceAsync() {
  console.log("Rice starting...");
  setTimeout(() => {
    console.log("Rice done!");
  }, 1000);
}

cookRice();
console.log("Am Farouk yells at the next customer");

cookRiceAsync();
console.log("Am Farouk yells at the next customer");





// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback:any) {
  console.log("Calling the rice supplier...");
  setTimeout(() => {
    callback("Rice delivered!");
  }, 1000);
}

orderRice((message:any) => {
  console.log(message);
});

console.log("Am Farouk keeps serving customers while waiting");






// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Order ready! ");
  }, 2000);
});

koshariOrder
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error("Something went wrong:", error);
  });

const sauceOrder = new Promise((_, reject) => {
  setTimeout(() => {
    reject("We're out of da2a!");
  }, 1000);
});

sauceOrder.catch((error) => {
  console.error(error);
});



// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Rice ready");
    }, 800);
  });
}

function getChickpeas(rice: string): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Chickpeas ready, rice was: " + rice);
    }, 800);
  });
}

function getSauce(chickpeas: string): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Sauce added, previous: " + chickpeas);
    }, 800);
  });
}

getRice()
  .then((rice) => getChickpeas(rice))
  .then((chickpeas) => getSauce(chickpeas))
  .then((finalOrder) => {
    console.log("Complete order ->", finalOrder);
  })
  .catch((error) => {
    console.error("Order pipeline failed:", error);
  });


 

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(): Promise<string | undefined> {
  try {
    const rice = await getRice();
    const chickpeas = await getChickpeas(rice);
    const finalOrder = await getSauce(chickpeas);

    console.log("Complete order (async/await) ->", finalOrder);
    return finalOrder;
  } catch (error) {
    console.error("Order pipeline failed:", error);
  }
}

makeKoshari();



