import React, { useEffect, useState } from "react";
import { View, Text, TouchableWithoutFeedback, Dimensions, StyleSheet } from "react-native";
import Ball from "./components/Ball";
import {styles} from "./styles";

const { width, height } = Dimensions.get("window");

export default function App() {
  const GRAVITY = 5; // velocidade de queda
  const JUMP = -30; // força do pulo
  const GAP = 255; // espaço entre canos
  const PIPE_WIDTH = 65; // largura dos canos
  const PIPE_SPEED = 5; // velocidade dos canos

  const [ballY, setBallY] = useState(height / 2);
  const [velocity, setVelocity] = useState(0);
  const [pipes, setPipes] = useState([{ x: width, height: Math.random() * (height / 2) }]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // gravidade e movimento do player
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setBallY((prev) => {
        let newY = prev + velocity;
        if (newY < 0) newY = 0;
        if (newY > height) {
          setGameOver(true);
          return prev;
        }
        return newY;
      });
      setVelocity((prev) => prev + GRAVITY);
    }, 30);

    return () => clearInterval(interval);
  }, [velocity, gameOver]);

  // movimento dos canos
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setPipes((prev) => {
        let newPipes = prev.map((pipe) => ({ ...pipe, x: pipe.x - PIPE_SPEED }));
        if (newPipes[0].x + PIPE_WIDTH < 0) {
          newPipes.shift();
          setScore((s) => s + 1);
        }
        if (newPipes[newPipes.length - 1].x < width / 2) {
          newPipes.push({ x: width, height: Math.random() * (height / 2) });
        }
        return newPipes;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [gameOver]);

  // colisão
  useEffect(() => {
    pipes.forEach((pipe) => {
      if (
        pipe.x < 50 && // posição da bola (x ~50px fixo)
        pipe.x + PIPE_WIDTH > 20
      ) {
        if (ballY < pipe.height || ballY > pipe.height + GAP) {
          setGameOver(true);
        }
      }
    });
  }, [pipes, ballY]);

  // reiniciar
  const restartGame = () => {
    setBallY(height / 2);
    setVelocity(0);
    setPipes([{ x: width, height: Math.random() * (height / 2) }]);
    setScore(0);
    setGameOver(false);
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        if (gameOver) {
          restartGame();
        } else {
          setVelocity(JUMP);
        }
      }}
    >
      <View style={styles.container}>
        {/* Player */}
        <Ball style={{ top: ballY, left: 50 }} />

        {/* Pipes */}
        {pipes.map((pipe, index) => (
          <React.Fragment key={index}>
            {/* Top pipe */}
            <View
              style={{
                position: "absolute",
                backgroundColor: "green",
                width: PIPE_WIDTH,
                height: pipe.height,
                left: pipe.x,
                top: 0,
              }}
            />
            {/* Bottom pipe */}
            <View
              style={{
                position: "absolute",
                backgroundColor: "green",
                width: PIPE_WIDTH,
                height: height - pipe.height - GAP,
                left: pipe.x,
                top: pipe.height + GAP,
              }}
            />
          </React.Fragment>
        ))}

        {/* Score */}
        <Text style={styles.score}>{score}</Text>

        {/* Game Over */}
        {gameOver && <Text style={styles.gameOver}>Game Over - Toque para reiniciar</Text>}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default App;
