const guardarRegistro = (registro) => {
    let registros = JSON.parse(localStorage.getItem('registros')) || [];

    registros.push(registro);

    localStorage.setItem('registros', JSON.stringify(registros));
}

const obtenerRegistros = () => {
    let registros = JSON.parse(localStorage.getItem('registros')) || [];
    return registros;
}

const mostrarHistorial = (historial) => {
    const registros = obtenerRegistros();

    historial.innerHTML = '';

    for(let registro of registros){
        historial.innerHTML += `
            <div class="card-registro">
                <img src="${registro.foto}" alt="Foto del relevamiento">

                <div class="card-info">
                    <h4>${registro.nombre}</h4>
                    <span>${registro.estado}</span>

                    <p><strong>Observación:</strong> ${registro.observacion}</p>
                    <p><strong>Fecha:</strong> ${registro.fecha}</p>
                    <p><strong>Ubicación:</strong> ${registro.latitude}, ${registro.longitude}</p>
                    <p><strong>Precisión:</strong> ${registro.precision} metros</p>
                    <p><strong>Recomendación:</strong> ${registro.recomendacion}</p>
                </div>
            </div>
        `;
    }
}

export { guardarRegistro, obtenerRegistros, mostrarHistorial };


