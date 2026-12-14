let tracks = [
    { name: 'SHOW', artist: 'Morgenshtern', music: 'Morgenshtern - SHOW.mp3', image: 'show.jpg' },
    { name: 'Повод', artist: 'Morgenshtern', music: 'Morgenshtern - Повод.mp3', image: 'images.jpg' },
    { name: 'Контракт', artist: 'Пошлая Молли', music: 'Пошлая Молли - Контракт.mp3', image: 'kontrakt.jpg' },
    { name: 'Супермаркет', artist: 'Пошлая Молли', music: 'Пошлая Молли - Супермаркет.mp3', image: 'supermarket.jpg' },
    { name: 'All Girls Are The Same', artist: 'Juice WRLD', music: 'Macklemore feat Lil Yachty - All Girls Are The Same.mp3', image: 'juce.jpg' },
    { name: 'Wasted', artist: 'Juice WRLD', music: 'Juice WRLD (ft. Lil Uzi Vert) - Wasted.mp3', image: 'juce.jpg' }
]

let currentTrack = 0;
let audio = new Audio();

let trackList = document.getElementById('Track_List');
let commonDiv = document.getElementById('Only_Tracks');
let player = document.getElementById('Player');

let cover = document.getElementById('cover');
let track_name = document.getElementById('track_name');
let track_artist = document.getElementById('track_artist');

let button_back = document.getElementById('back_list');
let button_prev = document.getElementById('prev_track');
let button_play = document.getElementById('play_track');
let button_pause = document.getElementById('pause_track');
let button_next = document.getElementById('next_track');
let button_shuffle = document.getElementById('shuffle_tracks');
let button_download = document.getElementById('download_track');
let volume = document.getElementById('volume');

audio.volume = volume.value;


function showTracks(){
    commonDiv.innerHTML = '';

    tracks.forEach(function(track, index){
        let trackText = document.createElement('p');
        trackText.innerText = track.artist + ' - ' + track.name;
        commonDiv.append(trackText);

        trackText.addEventListener('click', function(){
            trackList.style.display = 'none';
            player.style.display = 'block';
            openTrack(index);
        });
    });
}

function openTrack(index){
    currentTrack = index;

    cover.src = tracks[index].image;
    track_name.innerText = tracks[index].name;
    track_artist.innerText = tracks[index].artist;

    audio.src = tracks[index].music;
    audio.play();
}

function playTrack(){
    audio.play();
}

function pauseTrack(){
    audio.pause();
}

function nextTrack(){
    currentTrack++;

    if (currentTrack == tracks.length) {
        currentTrack = 0;
    }

    openTrack(currentTrack);
}

function prevTrack(){
    currentTrack--;

    if (currentTrack < 0) {
        currentTrack = tracks.length - 1;
    }

    openTrack(currentTrack);
}

function shuffleTracks(){
    let playingTrack = tracks[currentTrack];

    tracks.sort(function(){
        return Math.random() - 0.5;
    });

    currentTrack = tracks.indexOf(playingTrack);
    showTracks();
}

function backToList(){
    audio.pause();
    player.style.display = 'none';
    trackList.style.display = 'block';
}

function changeVolume(){
    audio.volume = volume.value;
}

function downloadTrack(){
    let link = document.createElement('a');
    link.href = tracks[currentTrack].music;
    link.download = tracks[currentTrack].music;
    link.click();
}

button_play.addEventListener('click' , playTrack);
button_pause.addEventListener('click' , pauseTrack);
button_next.addEventListener('click' , nextTrack);
button_prev.addEventListener('click' , prevTrack);
button_shuffle.addEventListener('click' , shuffleTracks);
button_back.addEventListener('click' , backToList);
volume.addEventListener('input' , changeVolume);
button_download.addEventListener('click' , downloadTrack);

showTracks();