//** DOM VARIABLES  */
const clothesBtn = document.querySelector("#Clothes");
const phonesBtn = document.querySelector("#Phones");
const computersBtn = document.querySelector("#Computers");
const smartwatchBtn = document.querySelector("#SmartWatch");
const parfumeryBtn = document.querySelector("#Parfumery");
const container = document.querySelector("#products");
const container1 = document.querySelector("#products1");
const container2 = document.querySelector("#products2");
const container3 = document.querySelector("#products3");
const container4 = document.querySelector("#products4");
const categories = document.getElementById("categories")
const API = "https://dummyjson.com"
//** DOM VARIABLES */

//** LOGICAL FUNCTION */
function getCategories(){
    fetch(API + "/products/category-list",{
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
    
    .then((res) => res.json())
    .then((data) =>{
        for(let i = 0; i< data.length; i++){
            const a = document.createElement("a");
            a.innerText = data[i];
            a.classList.add("capitalize");
            categories.appendChild(a);
        }
    })
}

getCategories();





phonesBtn.addEventListener("click", getPhones);
function getPhones() {
    container.innerHTML = "";
    
    fetch("https://dummyjson.com/products/category/smartphones")
    .then(res => res.json())
    .then(data => {
        let products = data.products;
        
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            
            container.innerHTML += `
            <div class="card">
            <img src="${product.images[0]}" alt="">
            <br>
          <h3>${product.title}</h3>
          <strong>$${product.price}</strong>
          ⭐⭐⭐⭐⭐⭐
          </div>
          `;
        }
    });
}
getPhones();

computersBtn.addEventListener("click", getComputers);
function getComputers() {
  container1.innerHTML = "";
  
  fetch("https://dummyjson.com/products/category/laptops")
    .then(res => res.json())
    .then(data => {
        let products = data.products;
        
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            
            container1.innerHTML += `
            <div class="card">
            <img src="${product.images[0]}" alt="">
            <br>
            <h3>${product.title}</h3>
            <strong>$${product.price}</strong>
            ⭐⭐⭐⭐⭐⭐
            </div>
            `;
        }
    });
}
getComputers();

smartwatchBtn.addEventListener("click", getsmartwatch);
function getsmartwatch() {
  container2.innerHTML = "";
  
  fetch("https://dummyjson.com/products/category/mens-watches")
    .then(res => res.json())
    .then(data => {
        let products = data.products;
        
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            
            container2.innerHTML += `
            <div class="card">
            <img src="${product.images[0]}" alt="">
            <br>
            <h3>${product.title}</h3>
            <strong>$${product.price}</strong>
            ⭐⭐⭐⭐⭐⭐
            </div>
            `;
        }
    });
}
getsmartwatch();

clothesBtn.addEventListener("click", getclothes);
function getclothes() {
  container3.innerHTML = "";
  
     fetch("https://dummyjson.com/products/category/mens-shirts")
     fetch("https://dummyjson.com/products/category/womens-dresses")
    .then(res => res.json())
    .then(data => {
        let products = data.products;
        
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            
            container3.innerHTML += `
            <div class="card">
            <img src="${product.images[0]}" alt="">
            <br>
            <h3>${product.title}</h3>
            <strong>$${product.price}</strong>
            ⭐⭐⭐⭐⭐⭐
            </div>
            `;
        }
    });
}
getclothes();

parfumeryBtn.addEventListener("click", getparfumery);
function getparfumery() {
  container4.innerHTML = "";
  
     fetch("https://dummyjson.com/products/category/fragrances")
    .then(res => res.json())
    .then(data => {
        let products = data.products;
        
        for (let i = 0; i < products.length; i++) {
            let product = products[i];
            
            container4.innerHTML += `
            <div class="card">
            <img src="${product.images[0]}" alt="">
            <br>
            <h3>${product.title}</h3>
            <strong>$${product.price}</strong>
            ⭐⭐⭐⭐⭐⭐
            </div>
            `;
        }
    });
}
getparfumery();