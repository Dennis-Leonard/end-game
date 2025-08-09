import { nanoid } from 'nanoid';
import { clsx } from 'clsx';

const Word = (props) => {
  const lastGuessedLetter = !!props.guessedLetters.length
    ? props.guessedLetters[props.guessedLetters.length - 1]
    : null;
  const lastGuessedLetterIsCorrect = !!props.guessedLetters.length
    ? props.word.toUpperCase().includes(lastGuessedLetter.toUpperCase())
    : false;

  const letterElements = props.word.split('').map((letter) => {
    const display = props.guessedLetters.includes(letter.toUpperCase())
      ? letter.toUpperCase()
      : '';
    return (
      <span
        key={nanoid()}
        className={clsx('letter', { 'missed-letter': display === '' })}
      >
        {props.isLost ? letter.toUpperCase() : display}
      </span>
    );
  });

  const a11yText = props.word
    .split('')
    .map((letter) => {
      const display = props.guessedLetters.includes(letter.toUpperCase())
        ? letter.toUpperCase()
        : 'blank';
      return display;
    })
    .join(' ');

  return (
    <>
      <section className="word">{letterElements}</section>
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {lastGuessedLetterIsCorrect
            ? !!props.guessedLetters.length &&
              `Correct! The letter ${lastGuessedLetter} is in the word`
            : !!props.guessedLetters.length &&
              `Sorry, the letter ${lastGuessedLetter} is not in the word`}
          {props.isOver
            ? ''
            : `You have ${props.guessesRemaining} attempts left`}
        </p>
        <p>
          {props.isLost
            ? `The word was: ${props.word.toUpperCase()}`
            : `Current word: ${a11yText}`}
        </p>
      </section>
    </>
  );
};

export default Word;
