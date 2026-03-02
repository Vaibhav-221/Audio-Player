console.log("spotify");
let currentSong = new Audio();
const BASE_URL = "http://127.0.0.1:3000/songs/";
// const playBtn = document.querySelector("#play");

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

async function getsong() {
    let a = await fetch(BASE_URL);
    let response = await a.text();

    let elements = document.createElement("div");
    elements.innerHTML = response;

    let songs = [];
    let links = elements.getElementsByTagName("a");

    for (let i = 0; i < links.length; i++) {
        const link = links[i];
        if (link.href.endsWith(".mp3")) {
            songs.push(link.href.split("/songs/")[1]);
        }
    }
    return songs;
}







async function main() {
    let songs = await getsong();
    console.log(songs);

    const playmusic = (track, pause = false) => {
        currentSong.src = BASE_URL + track;
        document.querySelector(".track-name").innerText = decodeURI(track);

        if (!pause) {
            currentSong.play();
            playBtn.classList.remove("fa-circle-play");
            playBtn.classList.add("fa-circle-pause"); 
            // pause = true;   // update flag
        } 
    }; 

    // Render song list
    let addsong = document.querySelector(".card ol");
    addsong.innerHTML = "";

    for (const echsng of songs) {
        addsong.innerHTML += `
            <li> 
                <div class="info">
                    <img src="music.avif" alt="" class="music-img">
                    <div class="song-name">${echsng}</div>
                    <div class="play">Play now</div>
                    <i class="fa-solid fa-circle-play"></i>
                </div>
            </li>
        `;
    }

    // Play song from library
    Array.from(document.querySelector(".card").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {
            let track = e.querySelector(".song-name").textContent.trim();
            playmusic(track);
        });
    });
    let playBtn = document.getElementById("play");
    // Play/Pause toggle
    playBtn.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            playBtn.classList.remove("fa-circle-play");
            playBtn.classList.add("fa-circle-pause");
        } else {
            currentSong.pause();
            playBtn.classList.remove("fa-circle-pause");
            playBtn.classList.add("fa-circle-play");
        }
    });


    // Time update
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".time").innerHTML =
            `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;

            document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    document.querySelector(".seek-bar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    }
    )

    
    const hamburger = document.querySelector(".hamburger");
    const menu = document.querySelector(".hero-left");
    
    // Toggle on click
    hamburger.addEventListener("click", () => {
      menu.classList.toggle("active");
      hamburger.classList.toggle("open"); // optional for animation
    });

    // ✅ Autoplay first song when page loads
    playmusic(songs[0], true);



    // adding event listners to the next
next.addEventListener("click", () => {
    currentSong.pause()
    console.log("Next clicked")

    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    if ((index + 1) < songs.length) {
        playmusic(songs[index + 1])
    }
}
)


// adding event listners to the previous
previous.addEventListener("click", () => {
    currentSong.pause()
    console.log("nect is previous")
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    if ((index - 1) >= 0) {
        playmusic(songs[index - 1])
    } }
    )
   
}

main();
