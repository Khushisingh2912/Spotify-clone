console.log("Welcome to Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('song/1.mp3');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));


let song = [
    {songName: "Dil Ibadat", filePath: "song/1.mp3", coverPath: "cover/1.jpg"},
    {songName: "Aaj Phir", filePath: "song/2.mp3", coverPath: "cover/2.jpg"},
    {songName: "Tu Hi Haqeeqat", filePath: "song/3.mp3", coverPath: "cover/3.jpg"},
    {songName: "Wajah Tum Ho", filePath: "song/4.mp3", coverPath: "cover/4.jpg"},
    {songName: "Tum Ho Toh", filePath: "song/5.mp3", coverPath: "cover/5.jpg"},
    {songName: "Kaise Hua", filePath: "song/6.mp3", coverPath: "cover/6.jpg"},
    {songName: "Labon Ko", filePath: "song/7.mp3", coverPath: "cover/7.jpg"},
    {songName: "Jaane Na Tu", filePath: "song/8.mp3", coverPath: "cover/8.jpg"},
    {songName: "Pehla Pyaar", filePath: "song/9.mp3", coverPath: "cover/9.jpg"},
    {songName: "Tujhe Sochta Hoon", filePath: "song/10.mp3", coverPath: "cover/10.jpg"},
]

songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = song[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = song[i].songName; 
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

const highlightCurrentAsPlaying = ()=>{
    makeAllPlays();
    const currentIcon = document.getElementById(String(songIndex));
    if(currentIcon){
        currentIcon.classList.remove('fa-play-circle');
        currentIcon.classList.add('fa-pause-circle');
    }
}

// MASTER PLAY 
document.querySelector('.bottom').addEventListener('click', (e) => {
   const masterPlayEl = document.getElementById('masterPlay'); // FRESH lookup every click

   if(e.target.closest('#masterPlay')){
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play().catch(err => console.error("Play error:", err));
        masterPlayEl.classList.remove('fa-play-circle');
        masterPlayEl.classList.add('fa-pause-circle');
        gif.style.opacity = 1;

        highlightCurrentAsPlaying();
    }
    else{
        audioElement.pause();
        masterPlayEl.classList.remove('fa-pause-circle');
        masterPlayEl.classList.add('fa-play-circle');
        gif.style.opacity = 0;

        const currentIcon = document.getElementById(String(songIndex));
        if(currentIcon){
            currentIcon.classList.remove('fa-pause-circle');
            currentIcon.classList.add('fa-play-circle');
        }
    }
   }

    // NEXT button
    if(e.target.closest('#next')){
        if(songIndex>=9){ songIndex = 0 }
        else{ songIndex += 1; }
        audioElement.src = `song/${songIndex+1}.mp3`;
        masterSongName.innerText = song[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play().catch(err => console.error("Play error:", err));
        document.getElementById('masterPlay').classList.remove('fa-play-circle');
        document.getElementById('masterPlay').classList.add('fa-pause-circle');
        gif.style.opacity = 1;

        highlightCurrentAsPlaying();
    }

    // PREVIOUS button
    if(e.target.closest('#previous')){
        if(songIndex<=0){ songIndex = 0 }
        else{ songIndex -= 1; }
        audioElement.src = `song/${songIndex+1}.mp3`;
        masterSongName.innerText = song[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play().catch(err => console.error("Play error:", err));
        document.getElementById('masterPlay').classList.remove('fa-play-circle');
        document.getElementById('masterPlay').classList.add('fa-pause-circle');
        gif.style.opacity = 1;

        highlightCurrentAsPlaying();
    }
})

//  Seekbar update 
audioElement.addEventListener('timeupdate', ()=>{
    let progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress;
})
myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

// SONG ITEM PLAY  
document.querySelector('.songItemContainer').addEventListener('click', (e) => {
    const clicked = e.target.closest('.songItemPlay');
    if(!clicked) return;

    makeAllPlays();
    songIndex = parseInt(clicked.id);
    clicked.classList.remove('fa-play-circle');
    clicked.classList.add('fa-pause-circle');
    audioElement.src = `song/${songIndex+1}.mp3`;
    masterSongName.innerText = song[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play().catch(err => console.error("Play error:", err));
    gif.style.opacity = 1;

    document.getElementById('masterPlay').classList.remove('fa-play-circle');
    document.getElementById('masterPlay').classList.add('fa-pause-circle');
})