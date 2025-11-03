const btn = document.getElementById('flashlightBtn')
const boo = document.getElementById('boo')
let lightOn = false

btn.addEventListener('click', () => {
    document.body.classList.toggle('flashlight')
    lightOn = !lightOn
    btn.textContent = lightOn ? 'Apagar a lanterna' : 'Acender a lanterna'

    if (lightOn) {
        boo.classList.add('show')
        const audio = new Audio('https://cdn.pixabay.com/audio/2022/10/20/audio_bf8e79a77d.mp3')
        audio.volume = 0.5
        audio.play()
        setTimeout(() => boo.classList.remove('show'), 1200)
    }
})
