import { useEffect, useRef, useState } from 'react';
import { FiActivity, FiPlay, FiRotateCcw } from 'react-icons/fi';
import Section from './Section.jsx';

const WIDTH = 800;
const HEIGHT = 220;
const GROUND_Y = 184;
const PLAYER_X = 70;
const PLAYER_WIDTH = 36;
const PLAYER_HEIGHT = 40;
const HIGH_SCORE_KEY = 'portfolio-dino-high-score';
const INITIAL_GAME = {
  dinoY: GROUND_Y - PLAYER_HEIGHT,
  velocityY: 0,
  obstacles: [],
  distance: 0,
  score: 0,
  speed: 5.5,
  spawnTimer: 70,
};

function readHighScore() {
  try {
    const saved = Number(window.localStorage.getItem(HIGH_SCORE_KEY));
    return Number.isFinite(saved) ? Math.max(0, saved) : 0;
  } catch {
    return 0;
  }
}

function drawDinosaur(context, y) {
  context.fillStyle = '#67e8f9';
  context.fillRect(PLAYER_X + 8, y + 13, 22, 18);
  context.fillRect(PLAYER_X + 19, y + 3, 14, 17);
  context.fillRect(PLAYER_X + 25, y + 8, 10, 10);
  context.fillRect(PLAYER_X + 1, y + 20, 10, 7);
  context.fillRect(PLAYER_X + 12, y + 30, 7, 10);
  context.fillRect(PLAYER_X + 25, y + 30, 7, 10);
  context.fillStyle = '#08202b';
  context.fillRect(PLAYER_X + 29, y + 6, 3, 3);
}

function drawCactus(context, obstacle) {
  const top = GROUND_Y - obstacle.height;
  const x = Math.round(obstacle.x);
  const center = x + obstacle.width / 2;
  context.fillStyle = '#67e8f9';
  context.fillRect(center - 4, top, 8, obstacle.height);
  context.fillRect(x + 1, Math.round(top + obstacle.height * 0.42), 7, 4);
  context.fillRect(x + 1, Math.round(top + obstacle.height * 0.28), 4, Math.round(obstacle.height * 0.2));
  context.fillRect(center + 4, Math.round(top + obstacle.height * 0.58), 8, 4);
  context.fillRect(center + 8, Math.round(top + obstacle.height * 0.43), 4, Math.round(obstacle.height * 0.2));
}

function drawScene(canvas, game) {
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, WIDTH, HEIGHT);
  context.fillStyle = '#07111f';
  context.fillRect(0, 0, WIDTH, HEIGHT);

  context.fillStyle = 'rgba(103, 232, 249, 0.22)';
  [[115, 49], [296, 78], [502, 42], [690, 66]].forEach(([x, y]) => {
    context.fillRect(x, y, 2, 2);
  });

  context.fillStyle = '#3b5365';
  context.fillRect(0, GROUND_Y, WIDTH, 2);
  context.fillStyle = 'rgba(103, 232, 249, 0.45)';
  const offset = Math.round(game.distance % 52);
  for (let x = -offset; x < WIDTH; x += 52) {
    context.fillRect(x, GROUND_Y + 9, 18, 2);
  }

  drawDinosaur(context, Math.round(game.dinoY));
  game.obstacles.forEach((obstacle) => drawCactus(context, obstacle));
}

function createObstacle() {
  const height = Math.random() > 0.55 ? 44 : 32;
  return { x: WIDTH + 8, width: 26, height };
}

function intersects(player, obstacle) {
  const cactus = {
    x: obstacle.x + 3,
    y: GROUND_Y - obstacle.height + 3,
    width: obstacle.width - 6,
    height: obstacle.height - 3,
  };
  return (
    player.x < cactus.x + cactus.width &&
    player.x + player.width > cactus.x &&
    player.y < cactus.y + cactus.height &&
    player.y + player.height > cactus.y
  );
}

export default function DinoRunner() {
  const canvasRef = useRef(null);
  const gameRef = useRef({ ...INITIAL_GAME, obstacles: [] });
  const phaseRef = useRef('idle');
  const highScoreRef = useRef(0);
  const [phase, setPhase] = useState('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = readHighScore();
    highScoreRef.current = saved;
    return saved;
  });

  const startGame = () => {
    gameRef.current = { ...INITIAL_GAME, obstacles: [] };
    phaseRef.current = 'playing';
    setScore(0);
    setPhase('playing');
    canvasRef.current?.focus({ preventScroll: true });
  };

  const jump = () => {
    const game = gameRef.current;
    if (phaseRef.current === 'playing' && game.dinoY >= GROUND_Y - PLAYER_HEIGHT - 0.5) {
      game.velocityY = -11.5;
    }
  };

  const handleKeyDown = (event) => {
    if (event.target.closest('button')) return;
    if (event.code !== 'Space' && event.key !== 'ArrowUp') return;

    event.preventDefault();
    if (phaseRef.current === 'playing') {
      jump();
    } else if (event.code === 'Space') {
      startGame();
    }
  };

  const handleStagePointerDown = (event) => {
    if (event.target.closest('button')) return;
    canvasRef.current?.focus({ preventScroll: true });
    if (phaseRef.current === 'playing') {
      jump();
    } else {
      startGame();
    }
  };

  useEffect(() => {
    if (phase !== 'playing') {
      drawScene(canvasRef.current, gameRef.current);
      return undefined;
    }

    let frameId;
    let previousTime = 0;
    const update = (time) => {
      if (phaseRef.current !== 'playing') return;

      const delta = previousTime ? Math.min((time - previousTime) / (1000 / 60), 2) : 1;
      previousTime = time;
      const game = gameRef.current;

      game.distance += game.speed * delta;
      const nextScore = Math.floor(game.distance / 160);
      if (nextScore !== game.score) {
        game.score = nextScore;
        game.speed = 5.5 + Math.min(nextScore * 0.06, 3.8);
        setScore(nextScore);
      }

      game.dinoY += game.velocityY * delta;
      game.velocityY += 0.62 * delta;
      if (game.dinoY >= GROUND_Y - PLAYER_HEIGHT) {
        game.dinoY = GROUND_Y - PLAYER_HEIGHT;
        game.velocityY = 0;
      }

      game.spawnTimer -= delta;
      if (game.spawnTimer <= 0) {
        game.obstacles.push(createObstacle());
        game.spawnTimer = 78 + Math.random() * 45;
      }
      game.obstacles.forEach((obstacle) => {
        obstacle.x -= game.speed * delta;
      });
      game.obstacles = game.obstacles.filter((obstacle) => obstacle.x + obstacle.width > 0);

      drawScene(canvasRef.current, game);
      const player = {
        x: PLAYER_X + 5,
        y: game.dinoY + 5,
        width: PLAYER_WIDTH - 10,
        height: PLAYER_HEIGHT - 6,
      };
      if (game.obstacles.some((obstacle) => intersects(player, obstacle))) {
        phaseRef.current = 'gameover';
        setPhase('gameover');
        if (game.score > highScoreRef.current) {
          highScoreRef.current = game.score;
          setHighScore(game.score);
          try {
            window.localStorage.setItem(HIGH_SCORE_KEY, String(game.score));
          } catch {
            // The score remains available for this session if storage is unavailable.
          }
        }
        return;
      }

      frameId = window.requestAnimationFrame(update);
    };

    frameId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frameId);
  }, [phase]);

  return (
    <Section
      id="dino-runner"
      title="Dino Runner"
      subtitle="A tiny retro runner. See how far you can get."
      icon={FiActivity}
    >
      <div className="dino-game" onKeyDown={handleKeyDown}>
        <div className="dino-game__bar">
          <span aria-hidden="true" /> <span aria-hidden="true" /> <span aria-hidden="true" />
          <small>portfolio://dino-runner</small>
          <div className="dino-game__scores">
            <span>SCORE <strong>{String(score).padStart(5, '0')}</strong></span>
            <span>BEST <strong>{String(highScore).padStart(5, '0')}</strong></span>
          </div>
        </div>
        <div className="dino-game__stage" onPointerDown={handleStagePointerDown}>
          <canvas
            ref={canvasRef}
            className="dino-game__canvas"
            width={WIDTH}
            height={HEIGHT}
            tabIndex="0"
            role="img"
            aria-label="Dino runner game. Press Space to start, Space or Up Arrow to jump, or tap the game area."
          />
          {phase !== 'playing' && (
            <div className="dino-game__overlay">
              <h3>{phase === 'gameover' ? 'Game Over' : 'Ready to run?'}</h3>
              {phase === 'gameover' ? (
                <p>
                  Final score: <strong>{score}</strong>
                  <br />
                  High score: <strong>{highScore}</strong>
                </p>
              ) : (
                <p>Press Start or Space to Play</p>
              )}
              <button type="button" className="btn btn--primary dino-game__action" onClick={startGame}>
                {phase === 'gameover' ? <FiRotateCcw aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                {phase === 'gameover' ? 'Try Again' : 'Start'}
              </button>
            </div>
          )}
        </div>
        <p className="dino-game__help">Jump with Space / ↑ or tap or click the game area.</p>
      </div>
    </Section>
  );
}
