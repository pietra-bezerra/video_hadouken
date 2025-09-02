var video = document.getElementById('player');

function playPause(){
    // parametro para pausar e dar play em um video
    if(video.paused){
        video.play();
    }else{
        video.pause();
    }
}

function makeBig(){
    //so o width aumenta tudo
    video.width = 700;
}

function makeSmall(){
    video.width = 300;
}

function makeNormal(){
    video.width = 450;
}

function telaCheia(){
    //funçao para tela cheia
    video.requestFullscreen();
}

function aumentarVolume(){
    video.volume += 0.1;
}

function diminuirVolume(){
    video.volume -= 0.1;
}

function mutar(){
    video.muted = true;
}

function desmutar(){
    video.muted = false;
}