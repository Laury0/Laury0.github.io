document.querySelectorAll('input[type="range"]').forEach(function(slider){
    let output=document.getElementById(slider.name+"-value");

    slider.addEventListener("input",function(){
        output.textContent=slider.value;
    });
});

document.querySelector(".php-email-form").addEventListener("submit",function(event){
    event.preventDefault();

    let forma=event.target;

    let duomenys={
        vardas:forma.elements["name"].value,
        pavarde:forma.elements["surname"].value,
        pastas:forma.elements["email"].value,
        telefonas:forma.elements["phone"].value,
        adresas:forma.elements["address"].value,
        vertinimas1:forma.elements["rating1"].value,
        vertinimas2:forma.elements["rating2"].value,
        vertinimas3:forma.elements["rating3"].value
    };

    console.log(duomenys);

    let rezultatas=document.getElementById("form-result");
    rezultatas.innerHTML="";

    for(let [pavadinimas,reiksme] of Object.entries(duomenys)){
        let eilute=document.createElement("p");
        eilute.textContent=pavadinimas+": "+reiksme;
        rezultatas.appendChild(eilute);
    }

    let vidurkis=(Number(duomenys.vertinimas1)+Number(duomenys.vertinimas2)+Number(duomenys.vertinimas3))/3;

    let vidurkioEilute=document.createElement("p");

    vidurkioEilute.textContent=
        duomenys.vardas+" "+duomenys.pavarde+": "+vidurkis.toFixed(2);

    rezultatas.appendChild(vidurkioEilute);
});

let forma=document.querySelector(".php-email-form");
let mygtukas=document.getElementById("submit-btn");

forma.addEventListener("input",function(){
    mygtukas.disabled=!forma.checkValidity();
});