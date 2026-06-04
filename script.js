let btn= document.querySelector("#add")
let inp = document.querySelector("input")
let tasks = document.querySelector(".tasks")
    

btn.addEventListener("click", () => {
let value= inp.value;

if(!value.length) return
tasks.innerHTML +=`
<div class="li">
    <h2>${value}
    </h2>
    <div>
    <button id="edit">edit</button>
    <button id="delete">delete</button>
</div>
</div>
`;
 inp.value="";

});