console.log("W10 practice loaded");
console.log("typeof 42 =>", typeof 42);
const billEl = document.getElementById("bill");
const tipEl = document.getElementById("tip");
const out1 = document.getElementById("out1");
const btn1 = document.getElementById("btn1");

const out2 = document.getElementById("out2");
const btn2 = document.getElementById("btn2");
const g1 = document.getElementById("g1");
const g2 = document.getElementById("g2");
const g3 = document.getElementById("g3");
function average3(a, b, c) {
 return (a + b + c) / 3;
}
const avg = average3(Number(g1.value), Number(g2.value), Number(g3.value));
btn2.addEventListener("click",function(){ 
    const gr1 = Number(g1.value);
    const gr2 = Number(g2.value);
    const gr3 = Number(g3.value);
    if (Number.isNaN(gr1)||Number.isNaN(gr2)||Number.isNaN(gr3)) {
 out2.textContent = "Please enter valid numbers.";
 return;
 }
    const avg = average3(gr1,gr2,gr3);
    out2.textContent = "Average grade = " + avg.toFixed(2)});


btn1.addEventListener("click", function () {
 const bill = Number(billEl.value);
 const tipPct = Number(tipEl.value);
 if (Number.isNaN(bill) || Number.isNaN(tipPct)) {
 out1.textContent = "Please enter valid numbers.";
 return;
 }
 const tipAmount = bill * (tipPct / 100);
 const total = bill + tipAmount;
 out1.textContent = "Tip: " + tipAmount.toFixed(2) + "\nTotal: " + total.toFixed(2);
});
