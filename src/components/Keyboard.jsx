import { clsx } from 'clsx';

const Keyboard = ({
  keyboard,
  word = { word },
  guessedLetters,
  addGuessedLetter,
  isOver,
}) => {
  const keyElements = keyboard.map((key) => {
    const guessed = guessedLetters.includes(key);
    const iscorrect = guessed && word.toUpperCase().includes(key);
    const iswrong = guessed && !word.toUpperCase().includes(key);
    const className = clsx('key', { correct: iscorrect }, { wrong: iswrong });
    return (
      <button
        key={key}
        className={className}
        disabled={guessed || isOver}
        aria-disabled={guessed || isOver}
        aria-label={`letter ${key}`}
        onClick={() => addGuessedLetter(key)}
      >
        {key}
      </button>
    );
  });
  return <section className="keyboard">{keyElements}</section>;
};

export default Keyboard;
