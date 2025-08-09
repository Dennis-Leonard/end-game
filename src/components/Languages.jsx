import { nanoid } from 'nanoid';
import { clsx } from 'clsx';

const Languages = (props) => {
  const languageElements = props.languages.map((chip, index) => {
    const styles = { backgroundColor: chip.backgroundColor, color: chip.color };
    const crossedOut = index < props.wrongGuessCount;
    const className = clsx('chip', { lost: crossedOut });
    return (
      <span key={nanoid()} className={className} style={styles}>
        {chip.name}
      </span>
    );
  });
  return <section className="language-chips">{languageElements}</section>;
};

export default Languages;
