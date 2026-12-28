let card = document.getElementById("card")
let btn = document.querySelectorAll(".add")
let question = document.getElementById("question");
let cancel = document.getElementById("cancel")
let confirm =  document.getElementById("confirm")
let notify = document.getElementById("notify");
let items = document.getElementById("no");
let cartBtn = document.getElementById("cart");
let form = document.getElementById("form")
let search = document.getElementById("search");
let result = document.getElementById("result")

let cart  = {
    "Dosa" : 0,
    "Idly" : 0,
    "Upma" : 0,
    "Vada" : 0,
    "Chicken Fried Rice" : 0,
    "Chicken Noodles" : 0,
    "Biryani" : 0,
    "Sprite 250ml"  : 0,
    "Thumbs Up 250ml" : 0,
    "7 Up 250ml"  : 0,
    "Ice Cream"  : 0,
    "Coffee"  : 0
}
let item;


btn.forEach(button =>{
    button.addEventListener("click",()=>{
        item = button.value;
        card.style.display = "flex"
        question.textContent = "How many " + item + "'s ?"
        

    })
})

cancel.addEventListener("click",()=>{
    card.style.display ="none"
})

confirm.addEventListener("click",()=>{
    card.style.display ="none";
    if(Number(items.value) > 0){
        notify.classList.add("active");
    setTimeout(()=>{
        notify.classList.remove("active")
    },2000);
    cart[item] = cart[item] + Number(items.value);
    localStorage.setItem("cart",JSON.stringify(cart));
    }
})

let type = new Typewriter("#Hero",{
    strings:["Your Cravings Our Responsiblity."],
    autoStart :true,
    keepLastString : true,
    loop: false,
    delay:50,
   
});

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    let name = search.value.trim();
    if(name in cart){
        result.classList.add("show");
        let a = document.createElement("a");
        a.href = "#" + name;
        a.textContent = name;
        result.append(a);
        a.style.textDecoration = "none"
        a.id ="temp"
        temp.addEventListener("click",()=>{
            result.style.display ="none"
        })
        
    }
    else{
        gsap.from("#search-bar",
            {
                x : 10,
                duration:0.1,
                repeat:2,
                yoyo : true,
                ease :"power1.out"

            }
        )
        navigator.vibrate(200)
        
    }
    


})

AOS.init(
    {
    duration: 1000,
    delay: 200,
    once: true,
    offset: 120,
    easing: "ease-in-out"
    }
);








