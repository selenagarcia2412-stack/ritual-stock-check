const hablar = (mensaje) => {
    const voz = new SpeechSynthesisUtterance(mensaje);
    voz.lang = 'es-AR';

    speechSynthesis.speak(voz);
}

export { hablar };

