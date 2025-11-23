let buttons = document.querySelectorAll(".btn");
let equal = document.getElementById("equal");
let display = document.getElementById("display");
let clearbtn = document.getElementById("clear");

let expression = ''
buttons.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        let value = btn.dataset.val;
        expression += value;
        display.textContent = expression;
    })
})

equal.addEventListener("click",()=>{
 if(expression){
       try {
    let result = eval(expression);
    display.textContent = result
    localStorage.setItem(expression +"=",JSON.stringify(result))
    expression = "";
    } catch (e) {
        display.textContent = "ERROR 🤦‍♀️";
        expression = "";
    }
 }
    
})

clearbtn.addEventListener("click",()=>{
    display.textContent = "Calculate ME 😍";
    expression = "";
    // localStorage.clear(); // This will delete all of the expressions from locaStorage but i am not going to enable it. because you know 😁.
});