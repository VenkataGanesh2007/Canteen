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
let gst = document.getElementById("gst")
let tbill = document.getElementById("tbill")

let checkout = document.getElementById("checkout")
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


if (savedCart === null){
    find.classList.add("low")
    checkout.style.display = "none"

}
else{
    Object.entries(savedCart).forEach(([key,value])=>{
        total += value
    });
    if(total === 0){
        find.classList.add("low")
        checkout.style.display = "none"
    }
    else {
        Object.entries(savedCart).forEach(([key,value])=>{
        if(value !==0){
            let div = document.createElement ("div");
            let div2 = document.createElement("div");
            let h1 = document.createElement("h1")
            let h2 =  document.createElement("h1")
            let image = document.createElement("img");
            let remove = document.createElement("button");
            remove.textContent = "Remove Item"
            remove.classList.add("remove")
            div.classList.add("cards")
            div2.classList.add("descript")
            h2.textContent = value
            image.src = "images/" + key + ".jpg" 
            image.classList.add("imag")
            remove.value = key
            h1.textContent = key;
            h1.classList.add("heading")
            h2.classList.add("heading")
            div2.append(h1,h2);
            div.append(image,div2,remove)
            list.append(div);
            billAmt += (value *menu[key]);
            remove.addEventListener("click",()=>{
                savedCart[remove.value] -= 1
                if(savedCart[remove.value] === 0){
                    delete savedCart[remove.value]
                    div.remove();
                }       
                localStorage.setItem("cart",JSON.stringify(savedCart));
                location.reload()
                
               
            })
            
            
        }
    }
    )
    bill.textContent = "₹" + billAmt
    let gstAmt = billAmt * (0.18);
    gst.textContent = "₹" + Math.round(gstAmt)
    let counter = new countUp.CountUp("tbill",(billAmt+gstAmt),{
        duration:3,
        prefix:"₹"
    });
    counter.start();
    }
    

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



