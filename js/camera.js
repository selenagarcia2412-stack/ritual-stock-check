const iniciarCamara = (video) => {
    console.log('INICIO CAMARA');

    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            video.srcObject = stream;
        })

    console.log('FIN CAMARA');
}

const capturarFoto = (video, canvas) => {
    const contexto = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    contexto.drawImage(video, 0, 0);

    console.log('Foto capturada');
}

const obtenerFoto = (canvas) => {
    const imagen = canvas.toDataURL('image/png');
    return imagen;
}

export { iniciarCamara, capturarFoto, obtenerFoto };

