function playAndGo(url) {
    // 1. 오디오 객체 생성 (깃허브 경로)
    const flipSound = new Audio('https://dino-21.github.io/0213_sound/sound/paper.mp3');
    
    // 2. 사운드 재생
    flipSound.play();

    // 3. 소리가 시작된 후 약 0.2초 뒤에 페이지 이동
    // (소리가 나오기 전에 페이지가 넘어가면 소리가 끊기기 때문입니다)
    setTimeout(() => {
        window.location.href = url;
    }, 200); 
}