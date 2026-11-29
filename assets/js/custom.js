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

function tikrintiLauka(laukas){

    let klaida="";
    let reiksme=laukas.value.trim();

    if(laukas.required && reiksme===""){
        klaida="Šis laukas privalomas";
    }

    else if(laukas.name==="name" || laukas.name==="surname"){
        if(!/^[\p{L}\s'-]+$/u.test(reiksme)){
            klaida="Galima naudoti tik raides";
        }
    }

    else if(laukas.type==="email" && !laukas.validity.valid){
        klaida="Įveskite tinkamą el. pašto adresą";
    }

    else if(laukas.type==="range" && (reiksme<1 || reiksme>10)){
        klaida="Vertinimas turi būti nuo 1 iki 10";
    }
    let pranesimas=laukas.parentElement.querySelector(".validation-error");
    if(!pranesimas){
        pranesimas=document.createElement("small");
        pranesimas.className="validation-error";
        laukas.parentElement.appendChild(pranesimas);
    }
    pranesimas.textContent=klaida;
    laukas.classList.toggle("invalid-field",klaida!=="");
    return klaida==="";
}

function tikrintiForma(){
    let teisinga=true;

    forma.querySelectorAll("input").forEach(function(laukas){
        if(laukas.name==="phone")return;
        if(!tikrintiLauka(laukas)){
            teisinga=false;
        }
    });
    mygtukas.disabled=!teisinga;
}

forma.querySelectorAll("input").forEach(function(laukas){
    if(laukas.name==="phone")return;
    laukas.addEventListener("input",tikrintiForma);
    laukas.addEventListener("blur",tikrintiForma);

});

tikrintiForma();

let telefonas=document.getElementById("phone");

telefonas.addEventListener("input",function(){
    let skaiciai=telefonas.value.replace(/\D/g,"");

    if(skaiciai.startsWith("370")){
        skaiciai=skaiciai.slice(3);
    }
    else if(skaiciai.startsWith("8")){
        skaiciai=skaiciai.slice(1);
    }
    skaiciai=skaiciai.slice(0,8);

    let formatas="+370";

    if(skaiciai.length>0){
        formatas+=" "+skaiciai.slice(0,3);
    }
    if(skaiciai.length>3){
        formatas+=" "+skaiciai.slice(3);
    }
    telefonas.value=formatas;
});

let valyti=document.getElementById("clear-btn");

valyti.addEventListener("click",function(){
    forma.reset();
    document.getElementById("form-result").innerHTML="";
    forma.querySelectorAll(".validation-error").forEach(function(klaida){
        klaida.remove();
    });
    forma.querySelectorAll(".invalid-field").forEach(function(laukas){
        laukas.classList.remove("invalid-field");
    });
    forma.querySelectorAll('input[type="range"]').forEach(function(slider){
        document.getElementById(slider.name+"-value").textContent=slider.value;
    });
    mygtukas.disabled=true;
});