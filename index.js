

document.getElementById("mybutton").onclick = function() {
const add = Number(document.getElementById("myinput1").value);
const add2 = Number(document.getElementById("myinput2").value);
const total = add + add2
document.getElementById("myp").value = total;
console.log(total);
};

