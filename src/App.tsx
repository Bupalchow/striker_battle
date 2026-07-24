import { GameScreen } from './components/game/GameScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { LobbyScreen } from './components/screens/LobbyScreen';
import { useGameSession } from './hooks/useGameSession';

export default function App() {
  const {
    name,
    setName,
    gender,
    setGender,
    joinCode,
    setJoinCode,
    roomCode,
    screen,
    gameState,
    myChoice,
    socketId,
    createRoom,
    joinRoom,
    chooseDirection,
    restartMatch,
    leaveRoom,
  } = useGameSession();

  if (screen === 'home') {
    return (
      <HomeScreen
        name={name}
        joinCode={joinCode}
        gender={gender}
        onNameChange={setName}
        onJoinCodeChange={setJoinCode}
        onGenderChange={setGender}
        onCreateRoom={createRoom}
        onJoinRoom={joinRoom}
      />
    );
  }

  if (screen === 'lobby') {
    return <LobbyScreen roomCode={roomCode} />;
  }

  if (screen === 'game' && gameState) {
    return (
      <GameScreen
        gameState={gameState}
        playerId={socketId}
        selectedDirection={myChoice}
        onChooseDirection={chooseDirection}
        onRestartMatch={restartMatch}
        onLeaveRoom={leaveRoom}
      />
    );
  }

  return null;
}