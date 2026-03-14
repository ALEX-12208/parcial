let loadMoreBtn = document.querySelector('#load-more')
let currentItem = 8

loadMoreBtn.onclick = () => {
    let boxes = boxes[i].style.display = 'inline-block';
    for(var i = currentItem; i < currentItem + 4; i++){
            boxes[i].computedStyleMap.display = 'inline-block';
    }
    currentItem +=4;
    if(currentItem >= boxes.length) {
        loadMoreBtn.computedStyleMap.diplay = 'none'
    }
}


//carro
const carro = document.getElementById('carro');
const elementos1 = document.getElementById('lista-1')
const lista = document.querySelector('#lista-carro tbody')
const vaciarcarroBtn = document.getElementById('vaciar-carro')


cargarEventListeners();

function cargarEventListeners() {
    elementos1.addEventListener('click', comprarElemento);
    carro.addEventListener('click', eliminarElemento)
    vaciarcarroBtn.addEventListener('click', vaciarcarro);

}


function comprarElemeto(e) {
    e.preventDefault();
    if(e.target.classList.contains('agregar-carro')) {
        const elememto = e.target.parentElement.parentElement;
    leerDatosElmento(elemento);

    }




}




function leerDatosElmento(elememto){
    const infoElemento ={
        imagen: elemento.querySelector('img').src,
        titulo: elememto.querySelector('h3').texContent,
        precio: elememto.querySelector('.precio').texContent,
        id: elememto.querySelector('a').getAttribute('data-id')
    }
    insertarCarro(infoElemento);
}

function insertarCarro(elememto){
    const row = document.createElement('tr');
    row.innerHTML =`
    <td>
        <img src="${elemento.imagen}" windth=100 height=150px>
    </td>
    <td>
        ${elemento.titulo}
    </td>
    <td>
    ${elememto.precio}
    </td>
    <td>
        <a href="#" class="borrar" data-id="${elemento.id}">X</a>
    </td>

    `;
    lista.appendChild(row);

}


function eliminarElemento(e){
    e.preventDefault();
    let elemento
        elementoId;

    if(e.target.classList.contains('borrar')){
        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
    }
}

function vaciarcarro(){
    while(lista.firstChild) { 
         lista.removeChild(lista.firstChild);
    }
    return false;


}