function playSound(e) {
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);
    
    if (!audio) return; // stops the function from running all together

    audio.currentTime = 0;//rewind to the start
    audio.play();

    key.classList.add('playing');
}

function removeTransition(e) { //remove transition
    if (e.propertyName !== 'transform') return;//skip it if its not a transform
    this.classList.remove('playing');
}

const keys = document.querySelectorAll('.key'); // gives array of every single matched
keys.forEach(key => key.addEventListener('transitionend', removeTransition));

window.addEventListener('keydown', playSound);
 