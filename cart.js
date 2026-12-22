let savedCart = JSON.parse(localStorage.getItem("cart"));
let total = 0;
let billAmt = 0;
let find = document.getElementById("not-find");
let list = document.getElementById("items");
let bill = document.getElementById("bill");
let order = document.getElementById("order");
let card = document.getElementById("card");
let box = document.getElementById("box");
let back = document.getElementById("back")
let menu = {
    "Dosa" : 30,
    "Idly" : 30,
    "Upma" : 50,
    "Vada" : 40,
    "Chicken Fried Rice" : 60,
    "Chicken Noodles" : 60,
    "Biryani" : 130,
    "Sprite 250ml"  : 25,
    "Thumbs Up 250ml" : 25,
    "7 Up 250ml"  : 25,
    "Ice Cream"  : 40,
    "Coffee"  : 10
}
Object.entries(savedCart).forEach(([key,value])=>{
    total += value
})
if (total === 0){
    find.classList.add("low")
}
else{
    
    Object.entries(savedCart).forEach(([key,value])=>{
        if(value !==0){
            let div = document.createElement ("div");
            let div2 = document.createElement("div");
            let h1 = document.createElement("h1")
            let h2 =  document.createElement("h1")
            let image = document.createElement("img");
            div.classList.add("cards")
            div2.classList.add("descript")
            h2.textContent = value
            image.src = "images/" + key + ".png" 
            image.height = "300"
            h1.textContent = key;
            div2.append(h1,h2);
            div.append(image,div2)
            list.append(div);
            billAmt += (value *menu[key]);
            bill.textContent = "Total Payble " +  "₹" + billAmt
            
        }
    })
}

order.addEventListener("click",()=>{
    let name = prompt("What's your name?");
    if(name !== null){
        box.textContent = "Thank You " + name 
        card.style.display = "flex"
    }
    
})

back.addEventListener("click",()=>{
    card.style.display = "none"
})