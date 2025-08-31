let scoreHomeEl = document.querySelector('.score_home');
let scoreGuestEl = document.querySelector('.score_guest');

let scoreHome = 0;
let scoreGuest = 0;

let btns = document.querySelectorAll('.score_btns');

function compareScore(firstTeam, secondTeam) {
    if (firstTeam > secondTeam) {
        return 'home';
    } else if (secondTeam > firstTeam) {
        return 'guest';
    } else {
        return 'draw';
    }
}

function addGlow(firstTeam, secondTeam) {
    if (compareScore(firstTeam, secondTeam) == 'home') {
        scoreHomeEl.classList.add('glow');
        scoreGuestEl.classList.remove('glow');
        console.log('home win');
    } else if (compareScore(firstTeam, secondTeam) == 'guest') {
        scoreGuestEl.classList.add('glow');
        scoreHomeEl.classList.remove('glow');
        console.log('guest win');
    } else {
        scoreGuestEl.classList.remove('glow');
        scoreHomeEl.classList.remove('glow');
        console.log('draw');
    }
}

function btnListener(event) {
    let btn = event.target;
    if (btn.classList.contains('score_btn')) {
        let score = btn.innerText.slice(1);
        if (btn.parentElement.classList.contains('home')) {
            scoreHome += Number(score);
            scoreHomeEl.textContent = scoreHome;
            console.log('scoreHome ', scoreHome);
        } else if (btn.parentElement.classList.contains('guest')) {
            scoreGuest += Number(score);
            scoreGuestEl.textContent = scoreGuest;
            console.log('scoreGuest ', scoreGuest);
        } else {
            console.log('something went wrong');
        }
        // add glow to team's score
        addGlow(scoreHome, scoreGuest);
    } else {
        console.log("The button hasn't been clicked yet");
    }
}

btns.forEach((elem) => {
    elem.addEventListener('click', btnListener);
});
