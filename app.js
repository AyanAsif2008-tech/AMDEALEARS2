fetch("./products.json")
    .then(r => r.json())
    .then(data => {
        let product = "";
        for (value of data) {
            product += 
            `<div class="card">
            <div class="card-banner">
                <img src=${value.p_img} alt="">
            </div>
            <div class="card-content">
                <p>${value.p_id}</p>
                <p>${value.p_name}</p>
                <p>${value.p_price}</p>
            </div>
            </div>
            `;
            document.getElementsByClassName("cards")[0].innerHTML = product

        }
    })

let btn = document.getElementById("btn")
let a = document.getElementById("a")
let b = document.getElementById("b")
 let c = document.getElementById("c")
 let d = document.getElementById("d")
 let e = document.getElementById("e")
// btn.addEventListener("mouseover",function(){
//     confirm("have you filled the form?")
// })
btn.addEventListener("click",function(){
    if(a.value !== "" && b.value !== "" && c.value !=="" && d.value !=="" && e.value !==""){
    alert("Succeesfully logged in")
    }
    else{
alert("please fill up all the fields")
    }
})
