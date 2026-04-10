import './AsteroidClicker.css';
import { useState, useEffect, useRef } from 'react';
import { AiFillSound } from "react-icons/ai";
import { FaVideo } from "react-icons/fa";
import asteroidClickerBackgroundSound from '/images/asteroid-clicker/asteroid-clicker-background.mp4';
import asteroidClickerLogo from '/images/asteroid-clicker/asteroid-clicker-logo.png';

function AsteroidClicker() {

  const asteroidImages = [
    'images/asteroid-clicker/asteroid-clicker-asteroid-1.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-2.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-3.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-4.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-5.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-6.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-7.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-8.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-9.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-10.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-11.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-12.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-13.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-14.png',
    'images/asteroid-clicker/asteroid-clicker-asteroid-15.png'
  ];

  const [asteroidClickerHitSound] = useState(
    new Audio('images/asteroid-clicker/asteroid-clicker-destroy-sound.mp3')
  );
  const [asteroidClickerMissSound] = useState(
    new Audio('images/asteroid-clicker/asteroid-clicker-miss-sound.mp3')
  )
  const [asteroidClickerSoundtrack] = useState(() => {
    const audio = new Audio('images/asteroid-clicker/asteroid-clicker-soundtrack.mp3');
    audio.loop = true;
    audio.volume = 0.5;
    return audio;
  });
  const [asteroidClickerSoundTrackPlaying, setAsteroidClickerSoundTrackPlaying] = useState(false);
  const [asteroidClickerVideoPlaying, setAsteroidClickerVideoPlaying] = useState(true);
  const asteroidClickerVideoRef = useRef<HTMLVideoElement>(null);

  const [asteroidImage, setAsteroidImage] = useState('');
  const totalCells = 90;
  const [cells, setCells] = useState(
    Array.from({ length: totalCells }, (_, i) => ({
      id: i,
      hasAsteroid: false
    }))
  );

  const [asteroidClickerGameStarted, setAsteroidClickerGameStarted] = useState(false);
  const [asteroidClickerGameEnded, setAsteroidClickerGameEnded] = useState(false);

  const [asteroidClickerPoints, setAsteroidClickerPoints] = useState(0);
  const [asteroidClickerTimeLeft, setAsteroidClickerTimeLeft] = useState(15);
  const [asteroidClickerDuration, setAsteroidClickerDuration] = useState(15);
  const [asteroidClickerBestScores, setAsteroidClickerBestScores] = useState<Record<number, number>>(() => {
    return JSON.parse(localStorage.getItem('asteroid-best-scores') || '{"15":0,"30":0,"60":0}');
  });
  const [asteroidClickerTotalClicks, setAsteroidClickerTotalClicks] = useState(0);

  const currentBestScore = asteroidClickerBestScores[asteroidClickerDuration] || 0;

  useEffect(() => {
    localStorage.setItem(
      'asteroid-best-scores',
      JSON.stringify(asteroidClickerBestScores)
    );
  }, [asteroidClickerBestScores]);

  useEffect(() => {
    let timer: any;

    if (asteroidClickerGameStarted && asteroidClickerTimeLeft > 0) {
      timer = setInterval(() => {
        setAsteroidClickerTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (asteroidClickerGameStarted && asteroidClickerTimeLeft === 0) {
      setAsteroidClickerBestScores((prev) => ({
        ...prev,
        [asteroidClickerDuration]: Math.max(
          prev[asteroidClickerDuration] || 0,
          asteroidClickerPoints
        )
      }));

      setAsteroidClickerGameStarted(false);
      setAsteroidClickerGameEnded(true);

      setCells((prev) =>
        prev.map((cell) => ({
          ...cell,
          hasAsteroid: false
        }))
      );
    }

    return () => clearInterval(timer);
  }, [asteroidClickerGameStarted, asteroidClickerTimeLeft]);

  const spawnAsteroid = () => {
    const randomIndex = Math.floor(Math.random() * totalCells);
    const randomAsteroidImage =
      asteroidImages[Math.floor(Math.random() * asteroidImages.length)];

    setAsteroidImage(randomAsteroidImage);

    setCells((prev) =>
      prev.map((cell, index) => ({
        ...cell,
        hasAsteroid: index === randomIndex
      }))
    );
  };

  const resetGame = () => {
    setAsteroidClickerBestScores((prev) => ({
      ...prev,
      [asteroidClickerDuration]: Math.max(
        prev[asteroidClickerDuration] || 0,
        asteroidClickerPoints
      )
    }));
    setAsteroidClickerGameStarted(false);
    setAsteroidClickerPoints(0);
    setAsteroidClickerTotalClicks(0);
    setAsteroidClickerTimeLeft(asteroidClickerDuration);

    setCells((prev) =>
      prev.map((cell) => ({
        ...cell,
        hasAsteroid: false
      }))
    );
  };

  const startGame = () => {
    setAsteroidClickerGameEnded(false);
    setAsteroidClickerGameStarted(true);
    setAsteroidClickerTimeLeft(asteroidClickerDuration);
    setAsteroidClickerPoints(0);
    setAsteroidClickerTotalClicks(0);
    spawnAsteroid();
  }

  const accuracy =
    asteroidClickerTotalClicks === 0 ? 0 : Math.round((asteroidClickerPoints / asteroidClickerTotalClicks) * 100);

  return (
    <div className="asteroid-clicker-wrapper">

      {asteroidClickerGameEnded && (
        <div className="asteroid-clicker-game-over-overlay">
          <div className="asteroid-clicker-game-over-container">
            <h1>GAME OVER</h1>

            <div className="asteroid-clicker-game-over-stats">
              <p>FINAL SCORE: <span>{asteroidClickerPoints}</span></p>
              <p>BEST SCORE: <span>{currentBestScore}</span></p>
              <p>ACCURACY: <span>{accuracy}%</span></p>
              <p>DURATION: <span>{asteroidClickerDuration} SECOND</span></p>
            </div>

            <div className="asteroid-clicker-game-over-buttons">
              <button onClick={() => {
                resetGame();
                startGame();
              }}>PLAY AGAIN</button>
              <button onClick={() => setAsteroidClickerGameEnded(false)}>
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      <video
        ref={asteroidClickerVideoRef}
        className="asteroid-clicker-background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src={asteroidClickerBackgroundSound}
          type="video/mp4"
        />
      </video>

      <AiFillSound className='asteroid-clicker-website-song-toggler' onClick={
        () => {
          if (asteroidClickerSoundTrackPlaying) {
            asteroidClickerSoundtrack.pause();
            setAsteroidClickerSoundTrackPlaying(false);
          } else {
            asteroidClickerSoundtrack.play();
            setAsteroidClickerSoundTrackPlaying(true);
          }
        }
      } style={
        {
          backgroundColor: asteroidClickerSoundTrackPlaying ? 'white' : '',
          cursor: 'pointer',
          color: asteroidClickerSoundTrackPlaying ? 'black' : ''
        }
      } />

      <FaVideo className='asteroid-clicker-website-video-toggler' onClick={
        () => {
          const video = asteroidClickerVideoRef.current;
          if (!video) return;

          if (asteroidClickerVideoPlaying) {
            video.pause();
            setAsteroidClickerVideoPlaying(false);
          } else {
            video.play();
            setAsteroidClickerVideoPlaying(true);
          }
        }}
        style={
          {
            backgroundColor: asteroidClickerVideoPlaying ? 'white' : '',
            cursor: 'pointer',
            color: asteroidClickerVideoPlaying ? 'black' : ''
          }
        } />

      <div className="asteroid-clicker-top-side">
        <div className="asteroid-clicker-top-left-side">
          <div className="asteroid-clicker-score">
            SCORE: <span style={{ color: 'goldenrod' }}>{asteroidClickerPoints}</span>
          </div>
          <div
            className="asteroid-clicker-accuracy"
            style={{ color: 'rgb(228, 228, 228)' }}
          >
            ACCURACY: <span style={{ color: 'lightblue' }}>{accuracy}%</span>
          </div>
        </div>

        <div className="asteroid-clicker-top-right-side">
          <div className="asteroid-clicker-time-left" style={{ color: 'rgb(228, 228, 228)' }}>
            TIME LEFT:  <span style={{ color: 'goldenrod' }}>
              00:{String(asteroidClickerTimeLeft).padStart(2, '0')}
            </span>
          </div>
          <div className="asteroid-clicker-best" style={{ color: 'rgb(228, 228, 228)' }}>BEST: <span style={{ color: 'lightblue' }}>{currentBestScore}</span></div>
        </div>
      </div>

      <div className="asteroid-clicker-middle-side">
        {cells.map((cell) => (
          <div
            key={cell.id}
            className="asteroid-clicker-cell"
            onClick={() => {
              setAsteroidClickerTotalClicks((prev) => prev + 1);
              if (cell.hasAsteroid) {
                spawnAsteroid();
                setAsteroidClickerPoints((prev) => prev + 1);
                asteroidClickerHitSound.play();
              } else if (asteroidClickerGameStarted) {
                asteroidClickerMissSound.play();
              }
            }
            }
          >
            {cell.hasAsteroid && (
              <img
                src={asteroidImage}
                alt="asteroid"
                onClick={() =>
                  asteroidClickerHitSound.play()
                }
              />
            )}
          </div>
        ))}
      </div>

      <div className="asteroid-clicker-bottom-side">
        {!asteroidClickerGameStarted && (
          <img
            className="asteroid-clicker-logo"
            src={asteroidClickerLogo}
            alt="logo"
          />
        )}
        <div className="asteroid-clicker-bottom-side-time-periods-side">
          {!asteroidClickerGameStarted && (
            <div className="asteroid-clicker-time-changer-container">
              <button className="asteroid-clicker-second-button" onClick={() => {
                setAsteroidClickerDuration(15);
                setAsteroidClickerTimeLeft(15);
              }}
                style={{
                  backgroundColor: asteroidClickerDuration === 15 ? 'rgb(228, 228, 228)' : '',
                  color: asteroidClickerDuration === 15 ? 'black' : '',
                  cursor: asteroidClickerGameStarted ? 'not-allowed' : 'pointer'
                }}
                disabled={
                  asteroidClickerGameStarted ? true : false
                }>15 SECOND</button>

              <button className="asteroid-clicker-second-button" onClick={() => {
                setAsteroidClickerDuration(30);
                setAsteroidClickerTimeLeft(30);
              }}
                style={{
                  backgroundColor: asteroidClickerDuration === 30 ? 'rgb(228, 228, 228)' : '',
                  color: asteroidClickerDuration === 30 ? 'black' : '',
                  cursor: asteroidClickerGameStarted ? 'not-allowed' : 'pointer'
                }}
                disabled={
                  asteroidClickerGameStarted ? true : false
                }>30 SECOND</button>

              <button className="asteroid-clicker-second-button" onClick={() => {
                setAsteroidClickerDuration(60);
                setAsteroidClickerTimeLeft(60);
              }}
                style={{
                  backgroundColor: asteroidClickerDuration === 60 ? 'rgb(228, 228, 228)' : '',
                  color: asteroidClickerDuration === 60 ? 'black' : '',
                  cursor: asteroidClickerGameStarted ? 'not-allowed' : 'pointer'
                }}
                disabled={
                  asteroidClickerGameStarted ? true : false
                }>60 SECOND</button>
            </div>
          )}
        </div>
        <div className="asteroid-clicker-bottom-side-buttons">
          <div className="asteroid-clicker-bottom-side-button" onClick={resetGame}>
            RESET
          </div>
          <button
            className="asteroid-clicker-start-button"
            onClick={startGame}
            disabled={asteroidClickerGameStarted ? true : false}
            style={{
              backgroundColor: asteroidClickerGameStarted ? 'rgb(100, 100, 100)' : 'rgb(228, 228, 228)',
              cursor: asteroidClickerGameStarted ? 'not-allowed' : 'pointer',
              color: asteroidClickerGameStarted ? 'black' : ''
            }}
          >
            START
          </button>
          <div className="asteroid-clicker-bottom-side-button">
            LEAVE
          </div>
        </div>
      </div>
    </div>
  );
}

export default AsteroidClicker;