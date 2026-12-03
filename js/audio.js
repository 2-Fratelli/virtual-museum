(() => {
    let audioContext;
    let audioSource;
    let mainGain;
    let modulation;
    let modulationDepth;

    const audio = document.getElementById("museum-ambience");

    async function start() {
        
        if (!audio) return;

        if (!audioContext) {
            audioContext = new AudioContext();

            audioSource = audioContext.createMediaElementSource(audio);
            mainGain = audioContext.createGain();

            // Volumen general
            mainGain.gain.value = 0.30;

            // Modulación suave del volumen (tremolo)
            modulation = audioContext.createOscillator();
            modulationDepth = audioContext.createGain();

            modulation.type = "sine";
            modulation.frequency.value = 0.18;
            modulationDepth.gain.value = 0.045;

            modulation.connect(modulationDepth);
            modulationDepth.connect(mainGain.gain);

            audioSource.connect(mainGain);
            mainGain.connect(audioContext.destination);

            modulation.start();
        }

        await audioContext.resume();

        audio.loop = true;

        try {
            await audio.play();
        } catch (error) {
            console.warn("No se pudo reproducir el audio:", error);
        }
    }

    function toggle() {
        if (!audio) return false;
    
        if (audio.paused) {
            start();
            return true;
        } else {
            audio.pause();
            return false;
        }
    }

    window.MuseumAudio = { start, toggle };
})();