import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { nanoid } from 'nanoid';

import './App.css';
import Header from './components/Header';
import Status from './components/Status';
import Languages from './components/Languages';
import Word from './components/Word';
import Keyboard from './components/Keyboard';
import languages from './assets/languages';
import { getFarewellText } from './utils/farwell-text';
import { getWord } from './utils/get-word';

function App() {
  const keyboard = [
    'Q',
    'W',
    'E',
    'R',
    'T',
    'Y',
    'U',
    'I',
    'O',
    'P',
    'A',
    'S',
    'D',
    'F',
    'G',
    'H',
    'J',
    'K',
    'L',
    'Z',
    'X',
    'C',
    'V',
    'B',
    'N',
    'M',
  ];
  const [word, setWord] = useState(null);
  const [gameId, setGameId] = useState(() => nanoid());
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [farewellText, setFarewellText] = useState(null);

  useEffect(() => {
    const fetchWord = async () => {
      const newWord = await getWord();
      setWord(newWord);
    };
    fetchWord();
  }, [gameId]);

  const maxWrong = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !word.toUpperCase().includes(letter.toUpperCase())
  ).length;
  const guessesRemaining = maxWrong - wrongGuessCount;
  const isLost = wrongGuessCount >= maxWrong;
  const isWon =
    word?.length > 0 &&
    word
      .split('')
      .every((letter) => guessedLetters.includes(letter.toUpperCase()));
  const isOver = isLost || isWon;

  const addGuessedLetter = (letter) => {
    setGuessedLetters((prevLetters) => {
      return prevLetters.includes(letter)
        ? prevLetters
        : [...prevLetters, letter];
    });
    const missedLetter = !word.toUpperCase().includes(letter.toUpperCase());
    if (missedLetter) {
      const language = languages[wrongGuessCount].name;
      setFarewellText(getFarewellText(language));
    }
  };

  const handleClick = () => {
    setWord(null);
    setGuessedLetters([]);
    setFarewellText(null);
    setGameId(nanoid());
  };

  return (
    <>
      {word?.length > 0 ? (
        <main>
          {isWon ? <Confetti recycle={false} numberOfPieces={3000} /> : null}
          <Header />
          <Status
            isWon={isWon}
            isLost={isLost}
            isOver={isOver}
            farewellText={farewellText}
          />
          <Languages languages={languages} wrongGuessCount={wrongGuessCount} />
          <Word
            word={word}
            guessedLetters={guessedLetters}
            guessesRemaining={guessesRemaining}
            isOver={isOver}
            isLost={isLost}
          />
          <Keyboard
            keyboard={keyboard}
            word={word}
            guessedLetters={guessedLetters}
            addGuessedLetter={addGuessedLetter}
            isOver={isOver}
          />
          {isOver ? (
            <button onClick={handleClick} className="new-game">
              New Game
            </button>
          ) : null}
        </main>
      ) : null}
    </>
  );
}

export default App;

