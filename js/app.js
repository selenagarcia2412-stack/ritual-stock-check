import { hablar } from './voz.js';
import { inicializarMapa, obtenerUbicacion, obtenerDatosUbicacion } from './geolocation.js';
import { iniciarCamara, capturarFoto, obtenerFoto } from './camera.js';
import { guardarRegistro, mostrarHistorial } from './storage.js';

const btnGeo = document.querySelector('#btn-geo');
const preUbicacion = document.querySelector('#pre-ubicacion');

const btnCamara = document.querySelector('#btn-camara');
const btnCaptura = document.querySelector('#btn-captura');
const video = document.querySelector('#video');
const canvas = document.querySelector('#canvas');

const nombre = document.querySelector('#nombre');
const observacion = document.querySelector('#observacion');
const estado = document.querySelector('#estado');

const btnGuardar = document.querySelector('#btn-guardar');
const preMensaje = document.querySelector('#pre-mensaje');
const historial = document.querySelector('#historial');


const generarRecomendacion = (estado) => {
    let recomendacion = '';

    switch (estado) {
        case 'Stock completo':
            recomendacion = 'El punto se encuentra en buen estado. Se recomienda mantener el control semanal.';
            break;

        case 'Stock bajo':
            recomendacion = 'Se recomienda reponer productos prioritarios para evitar faltantes.';
            break;

        case 'Sin stock':
            recomendacion = 'Se recomienda coordinar una reposicion urgente para este punto.';
            break;

        case 'Producto dañado':
            recomendacion = 'Se recomienda retirar el producto dañado y registrar el incidente.';
            break;

        default:
            recomendacion = 'Se recomienda revisar nuevamente el estado del punto.';
            break;
    }

    return recomendacion;
}


btnGeo.addEventListener('click', () => {
    obtenerUbicacion(preUbicacion);
});


btnCamara.addEventListener('click', () => {
    iniciarCamara(video);
});


btnCaptura.addEventListener('click', () => {
    capturarFoto(video, canvas);
});


btnGuardar.addEventListener('click', () => {
    const ubicacion = obtenerDatosUbicacion();
    const foto = obtenerFoto(canvas);
    const recomendacion = generarRecomendacion(estado.value);

    const registro = {
        nombre: nombre.value,
        observacion: observacion.value,
        estado: estado.value,
        latitude: ubicacion.latitude,
        longitude: ubicacion.longitude,
        precision: ubicacion.precision,
        foto: foto,
        fecha: new Date().toLocaleString(),
        recomendacion: recomendacion
    }

    guardarRegistro(registro);
    preMensaje.innerText = 'Registro guardado correctamente';
    hablar('Registro guardado correctamente');
    mostrarHistorial(historial);

    nombre.value = '';
    observacion.value = '';
});


inicializarMapa();
mostrarHistorial(historial);