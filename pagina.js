let display = document.querySelector("#displayTempo");
let input = document.querySelector("#inputSecondi");
let btnAvvia = document.querySelector("#btnAvvia");
let btnPausa = document.querySelector("#btnPausa");
let btnReset = document.querySelector("#btnReset");
 let timer;
 let conteggio;

 //avvia

btnAvvia.addEventListener(`click`, ()=> {
    let secondi = Number(document.querySelector("#inputSecondi").value);
    timer = setInterval(() => {
        secondi--;
        document.querySelector(`#displayTempo`).innerText = secondi;
        if (secondi <= 0){
            clearInterval(timer);
            alert("Fine!");
        }
    }, 1000);
});

// pausa 

btnPausa.addEventListener(`click`, ()=> {
    clearInterval(timer);
});

// reset

btnReset.addEventListener(`click`, ()=> {
    clearInterval(timer);
    input.value = "";
    display.innerText = "0";
    secondi = undefined;
});

