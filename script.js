let nas_task = document.querySelector("#task");
let lista_taskova = document.querySelector("ul");
let ubacivanje = document.querySelector("#dodaj");


const UbacivanjeTaska = () =>{
    let ceo_task = document.createElement("li");
    
    let task_div = document.createElement("div");
    task_div.classList = "task";
    
    let cekiraj = document.createElement("input");
    cekiraj.type = "checkbox";

    let task = document.createElement("label");
    task.textContent = nas_task.value;
    
    let dugme = document.createElement("input");
    dugme.type = "button";
    dugme.value = "X";
    dugme.classList = "izbrisi";

    lista_taskova.appendChild(ceo_task);
    
    ceo_task.appendChild(task_div);
    ceo_task.appendChild(dugme);

    task_div.appendChild(cekiraj);
    task_div.appendChild(task);

   cekiraj.addEventListener("change", () => {
        if (cekiraj.checked) {
            task.style.textDecoration = "line-through";
            task.style.color = "grey"
        } 
        else {
            task.style.textDecoration = "none";
            task.style.color = "white";
        }
    });
}

ubacivanje.addEventListener("click", () =>{
    UbacivanjeTaska();
    nas_task.value = "";
})

lista_taskova.addEventListener("click", (e) =>{
    if(e.target.closest(".izbrisi")){
        e.target.closest("li").remove();
    }
})
