const songImg = document.querySelector('.songImg');
const songName = document.querySelector('.name');
const songArtist = document.querySelector('.artist');
const currentTime = document.querySelector('.currentTime');
const control = document.querySelector('.control');
const totalDuration = document.querySelector('.totalDuration');
const volumeChanger = document.querySelector('.volumeChanger');
const randomSong = document.querySelector('.randomSong');
const prevSong = document.querySelector('.prevSong');
const playpauseSong = document.querySelector('.playpauseSong');
const nextSong = document.querySelector('.nextSong');
const playlistContainer = document.querySelector('.playlist');
const playList = document.getElementById('playList');
let currentTrack = document.createElement('audio');
let trackIndex = 0;
let isRandom = false;
let isPlaying = false;
let updateTimer;

const musicArray =  [
    {
        img : 'Images/levitating.jpeg',
        name : 'Levitating',
        artist: 'Dua Lipa',
        music: 'Music/levitating.mp3'
    },
    {
        img : 'Images/cruelsummer.jpeg',
        name : 'Cruel Summer',
        artist: 'Tailor Swift',
        music: 'Music/cruelsummer.mp3'
    },
    {
        img : 'Images/shapeofyou.jpeg',
        name : 'Shape of you',
        artist: 'Ed sheeren',
        music: 'Music/shapeofyou.mp3'
    },
    {
        img : 'Images/wedonttalk.jpeg',
        name : 'We dont talk anymore',
        artist: 'Charlie puth',
        music: 'Music/wedonttalk.mp3'
    },
    {
        img : 'Images/Perfect.jpeg',
        name : 'Perfect',
        artist: 'Ed sheeren',
        music: 'Music/Perfect.mp3'
    },
    {
        img : 'Images/Lover.jpeg',
        name : 'Lover',
        artist: 'Tailor Swift',
        music: 'Music/lover.mp3'
    },
    {
        img : 'Images/dandelions.jpeg',
        name : 'Dandelions',
        artist: 'Ruth B',
        music: 'Music/dandelions.mp3'
    },
    {
        img : 'Images/attention.jpeg',
        name : 'Attention',
        artist: 'Charlie Puth',
        music: 'Music/attention.mp3'
    },
    {
        img : 'Images/backtofriends.jpeg',
        name : 'Back to Friends',
        artist: 'Somber',
        music: 'Music/backtofriends.mp3'
    },
    {
        img : 'Images/birdsoffeather.jpeg',
        name : 'Birds of a Feather',
        artist: 'Billie Elish',
        music: 'Music/birdsoffeather.mp3'
    },
    {
        img : 'Images/espresso.jpeg',
        name : 'Espresso',
        artist: 'Sabrina carpenter',
        music: 'Music/espresso.mp3'
    },
];

loadTrack(trackIndex);
loadPlaylist()

function loadTrack(trackIndex) {
    clearInterval(updateTimer);
    reset();

    currentTrack.src = musicArray[trackIndex].music;
    currentTrack.load();

    songImg.style.backgroundImage = 'url(' + musicArray[trackIndex].img + ')';
    songName.textContent = musicArray[trackIndex].name;
    songArtist.textContent = musicArray[trackIndex].artist;

    updateTimer = setInterval(setUpdate, 1000);

    currentTrack.addEventListener('ended', nextMusic);

    highlightCurrentSong();
}
function loadPlaylist() {
    playlistContainer.innerHTML = "";

    const closeIcon = document.createElement('div');
    closeIcon.classList.add('close-icon');
    closeIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    closeIcon.addEventListener('click', closePlayer);
    playlistContainer.appendChild(closeIcon);

    
    musicArray.forEach((song, index) => {

        const container = document.createElement('div');
        container.classList.add('playlist-container');

        const image = document.createElement('img');
        image.classList.add('playlist-img');
        image.style.backgroundImage = 'url(' + song.img + ')';

        const item = document.createElement('li');
        item.classList.add('songName');
        item.textContent = song.name;
        item.dataset.index = index;

        const item2 = document.createElement('li');
        item2.classList.add('songArtist');
        item2.textContent = song.artist;

        item.addEventListener('click', () => {
            trackIndex = index;
            loadTrack(trackIndex);
            playMusic();
        });

        playlistContainer.append(container);
        container.appendChild(image);
        container.appendChild(item);
        item.appendChild(item2);
    });
}
function highlightCurrentSong() {
    const allItems = document.querySelectorAll('.playlist-container');
    allItems.forEach((item, idx) => {
        if (idx === trackIndex) {
            item.classList.add('active-song');
        } else {
            item.classList.remove('active-song');
        }
    });
}
function openPlayer() {
    const playList = document.getElementById('playList');
    playList.style.display = 'block';
}
function closePlayer() {
    const playList = document.getElementById('playList');
    playList.style.display = 'none';
}
function reset() {
    currentTime.textContent = '00:00';
    control.value = 0;
    totalDuration.textContent = '00:00'
}
function seekControl() {
    let seekControl = currentTrack.duration * (control.value / 100)
    currentTrack.currentTime = seekControl;
}
function setVolume() {
    currentTrack.volume = volumeChanger.value / 100;
}
function setUpdate() {
    let controlPosition = 0;
    if (!isNaN(currentTrack.duration)) {
        controlPosition = currentTrack.currentTime * (100 / currentTrack.duration);
        control.value = controlPosition;

        let currentMinutes = Math.floor(currentTrack.currentTime / 60);
        let currentSeconds = Math.floor(currentTrack.currentTime - currentMinutes * 60);
        let durationMinutes = Math.floor(currentTrack.duration / 60);
        let durationSeconds = Math.floor(currentTrack.duration - durationMinutes * 60);

        if(currentSeconds < 10) {currentSeconds = "0" + currentSeconds; }
        if(durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
        if(currentMinutes < 10) {currentMinutes = "0" + currentMinutes; }
        if(durationMinutes < 10) { durationMinutes = "0" + durationMinutes; }

        currentTime.textContent = currentMinutes +  ':' + currentSeconds;
        totalDuration.textContent = durationMinutes + ':' + durationSeconds;
    }
}
function randomMusic() {
    isRandom ?  pauseRandom() : playRandom();
}
function playRandom() {
    isRandom = true;
    randomSong.classList.add('randomActive');
}
function pauseRandom() {
    isRandom = false;
    randomSong.classList.remove('randomActive');
}
function prevMusic() {
    if (trackIndex > 0) {
        trackIndex -= 1;
    } else {
        trackIndex = musicArray.length -1;
    }
    loadTrack(trackIndex);
    playMusic();
}
function playpauseMusic() {
    isPlaying ? pauseMusic() : playMusic();
}
function pauseMusic() {
    currentTrack.pause();
    isPlaying = false;
    songImg.classList.remove('rotate');
    playpauseSong.innerHTML = '<i class="fa-solid fa-play"></i>'
}
function playMusic() {
    currentTrack.play();
    isPlaying = true;
    songImg.classList.add('rotate');
    playpauseSong.innerHTML = '<i class="fa-solid fa-pause"></i>'
}
function nextMusic() {
    if (trackIndex < musicArray.length - 1 && isRandom === false) {
        trackIndex += 1;
    } else if(trackIndex < musicArray.length - 1 && isRandom === true) {
        let randomIndex = Number.parseInt(Math.random() * musicArray.length);
        trackIndex = randomIndex;
    } else {
        trackIndex = 0;
    }
    loadTrack(trackIndex);
    playMusic();
}
function repeatMusic() {
    let currentIndex = trackIndex;
    loadTrack(trackIndex);
    playMusic();
}