let card = document.getElementById("card")
let btn = document.querySelectorAll(".add")
let question = document.getElementById("question");
let cancel = document.getElementById("cancel")
let confirm =  document.getElementById("confirm")
let notify = document.getElementById("notify");
let items = document.getElementById("no");
let cart  = {}

btn.forEach(button =>{
    button.addEventListener("click",()=>{
        let item = button.value;
        card.style.display = "flex"
        question.textContent = "How many " + item + "'s ?"

    })
})

cancel.addEventListener("click",()=>{
    card.style.display ="none"
})

confirm.addEventListener("click",()=>{
    card.style.display ="none";
    notify.classList.add("active");
    setTimeout(()=>{
        notify.classList.remove("active")
    },2000)

})


