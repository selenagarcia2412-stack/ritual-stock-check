let latitude = -34.6031675;
let longitude = -58.3969223;
let precision = null;

let map = null;
let markerUsuario = null;

const inicializarMapa = () => {
    map = L.map('map').setView([latitude, longitude], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const puntoRitual = L.marker([latitude, longitude]).addTo(map);
    puntoRitual.bindPopup('Punto Ritual de referencia').openPopup();
}

const obtenerUbicacion = (preUbicacion) => {
    if(!navigator.geolocation){
        preUbicacion.innerText = 'El navegador no soporta la API de Geolocalización';
    } else {
        navigator.geolocation.getCurrentPosition(geoSuccess, geoError, {});
    }
}

const geoSuccess = (position) => {
    latitude = position.coords.latitude;
    longitude = position.coords.longitude;
    precision = position.coords.accuracy;

    const preUbicacion = document.querySelector('#pre-ubicacion');

    preUbicacion.innerText = `Latitud: ${latitude}
Longitud: ${longitude}
Precisión: ${precision} metros`;

    map.setView([latitude, longitude], 16);

    if(markerUsuario != null){
        map.removeLayer(markerUsuario);
    }

    markerUsuario = L.marker([latitude, longitude]).addTo(map);
    markerUsuario.bindPopup('Ubicación del relevamiento').openPopup();

    console.log({latitude, longitude, precision});
}

const geoError = (err) => {
    const preUbicacion = document.querySelector('#pre-ubicacion');

    switch (err.code) {
        case err.PERMISSION_DENIED:
            preUbicacion.innerText = 'Permiso de ubicación denegado';
            console.log('Permiso denegado');
            break;

        case err.POSITION_UNAVAILABLE:
            preUbicacion.innerText = 'Ubicación no disponible';
            console.log('Ubicación no disponible');
            break;

        case err.TIMEOUT:
            preUbicacion.innerText = 'Tiempo de espera agotado';
            console.log('Tiempo de espera agotado');
            break;
    }
}

const obtenerDatosUbicacion = () => {
    return {
        latitude,
        longitude,
        precision
    }
}

export { inicializarMapa, obtenerUbicacion, obtenerDatosUbicacion };