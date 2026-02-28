document.addEventListener("DOMContentLoaded", ()=> {
    console.log("Ready!")
})

const navnKnapp = document.getElementById("addNavn");
const fornavnInput = document.getElementById("fornavn");
const etternavnInput = document.getElementById("etternavn");
const title = document.getElementById("title");

addNavn.addEventListener("click", setName);

function setName(event) {
    event.preventDefault();
    const fornavn = fornavnInput.value.trim();
    const etternavn = etternavnInput.value.trim();

    if(fornavn === "" || etternavn === "") {
        alert("Skriv inn både fornavn og etternavn!");
        return;
    }

    title.textContent = `${fornavn} ${etternavn} sin to-do liste`;
}

const task = document.getElementById("gjoremal");
const addKnapp = document.getElementById("addGjoremal");
const toDoList = document.getElementById("toDoList");

addKnapp.addEventListener("click", addTask);

function addTask(event){
    event.preventDefault();
    const taskText = task.value.trim();

    if(taskText === ""){
        alert ("Skriv inn et gjøremål!");
        return;
    }

    // 1. Lag nytt listeelement
    const li = document.createElement("li");

    //checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    //tekst
    const span = document.createElement("span");
    span.textContent = taskText;

    //når checkbox krysses av/på
    checkbox.addEventListener("change", () => {
        span.classList.toggle("completed");
    });

    // 2. Sett teksten til det brukeren skrev
    li.appendChild(checkbox);
    li.appendChild(span);

    // 3. Legg elementet i listen
    toDoList.appendChild(li);

    // 4. Tøm inputfeltet
    task.value = "";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", () => {
        toDoList.removeChild(li);
    });

    li.appendChild(deleteBtn);
}

