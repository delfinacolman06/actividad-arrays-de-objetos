let empleados=[];
let cantA=0;
let cantB=0;
let cantC=0;

document.getElementById('BtnIngresar').addEventListener('click', ()=>{
    let nombre= document.getElementById('IDNom').value;
    let categoria= document.getElementById('IDCat').value.toUpperCase();
    let antiguedad= parseInt(document.getElementById('IDAnt').value);
    let sueldoB=0;
    if(categoria=="A"){
        sueldoB= 1840;
        cantA++;
    }
    else if(categoria=="B"){
        sueldoB= 1080;
        cantB++;
    }
    else if(categoria=="C"){
        sueldoB = 2000;
        cantC++;
    }

    let jubilacion= sueldoB * (11/100);
    let sindicato= sueldoB * (4/100);
    let obraSocial= sueldoB * (3/100);
    let premio= 0;
    if(antiguedad>17){
        premio= 100;
    }

    let sueldoN= sueldoB+premio- jubilacion-sindicato-obraSocial;
    let nueEmpleado={
        nombre: nombre,
        categoria: categoria,
        antiguedad: antiguedad,
        sueldoB: sueldoB,
        jubilacion: jubilacion,
        sindicato: sindicato,
        obraSocial: obraSocial,
        premio: premio,
        sueldoN: sueldoN
    };
    empleados.push(nueEmpleado);
    console.log(empleados);
});
document.getElementById('BtnMostrar').addEventListener('click', ()=>{
    let div= document.getElementById('pepe');
    div.innerHTML = "";
    let tabla= document.createElement('table');
    let thead= document.createElement('thead');
    let tbody= document.createElement('tbody');
    let filaTitulo= document.createElement('tr');

    let thnom= document.createElement('th');
    let thcat= document.createElement('th');
    let thant= document.createElement('th');
    let thsuelb= document.createElement('th');
    let thjubi= document.createElement('th');
    let thsind= document.createElement('th');
    let thobra= document.createElement('th');
    let thprem= document.createElement('th');
    let thsueln= document.createElement('th');

    thnom.textContent = 'Empleado';
    thcat.textContent = 'Categoria';
    thant.textContent = 'Antiguedad';
    thsuelb.textContent = 'Sueldo Bruto';
    thjubi.textContent = 'Jubilacion';
    thsind.textContent = 'Sindicato';
    thobra.textContent = 'Obra Social';
    thprem.textContent = 'Premio';
    thsueln.textContent = 'Sueldo Neto';

    filaTitulo.appendChild(thnom);
    filaTitulo.appendChild(thcat);
    filaTitulo.appendChild(thant);
    filaTitulo.appendChild(thsuelb);
    filaTitulo.appendChild(thjubi);
    filaTitulo.appendChild(thsind);
    filaTitulo.appendChild(thobra);
    filaTitulo.appendChild(thprem);
    filaTitulo.appendChild(thsueln);

    thead.appendChild(filaTitulo);
    tabla.appendChild(thead);

    empleados.forEach(emp =>{
        let filaDetalle= document.createElement('tr');

        let tdnom= document.createElement('td');
        let tdcat= document.createElement('td');
        let tdant= document.createElement('td');
        let tdsuelb= document.createElement('td');
        let tdjubi= document.createElement('td');
        let tdsind= document.createElement('td');
        let tdobra= document.createElement('td');
        let tdprem= document.createElement('td');
        let tdsueln= document.createElement('td');

        tdnom.textContent= emp.nombre;
        tdcat.textContent= emp.categoria;
        tdant.textContent= emp.antiguedad;
            if(emp.antiguedad < 15){
    tdant.style.color = "red";
    tdant.style.fontWeight = "bold";
}
        tdsuelb.textContent= emp.sueldoB;
        tdjubi.textContent= emp.jubilacion;
        tdsind.textContent= emp.sindicato;
        tdobra.textContent= emp.obraSocial;
        tdprem.textContent= emp.premio;
        tdsueln.textContent= emp.sueldoN;
 

        filaDetalle.appendChild(tdnom);
        filaDetalle.appendChild(tdcat);
        filaDetalle.appendChild(tdant);
        filaDetalle.appendChild(tdsuelb);
        filaDetalle.appendChild(tdjubi);
        filaDetalle.appendChild(tdsind);
        filaDetalle.appendChild(tdobra);
        filaDetalle.appendChild(tdprem);
        filaDetalle.appendChild(tdsueln);
        tbody.appendChild(filaDetalle);

    });
    tabla.appendChild(tbody);
    div.appendChild(tabla);
});