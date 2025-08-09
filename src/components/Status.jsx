import { clsx } from 'clsx';

const Status = ({ isWon, isLost, isOver, farewellText }) => {
  const stillPlaying = !isWon && !isLost;
  const showFarewell = stillPlaying && !!farewellText;
  const className = clsx(
    'game-status',
    { won: isWon },
    { lost: isLost },
    { farewell: showFarewell }
  );

  const renderStatus = () => {
    switch (true) {
      case isWon:
        return (
          <>
            <h2>You win!</h2>
            <p>Well done! 🎉</p>
          </>
        );
      case isLost:
        return (
          <>
            <h2>Game Over!</h2>
            <p>You lose, better start learning Assembly! 🙁</p>
          </>
        );
      case stillPlaying && !!farewellText:
        return (
          <>
            <p className="farewell-message">{farewellText}</p>
          </>
        );
      default:
        return <></>;
    }
  };

  return (
    <>
      <section aria-live="polite" role="status" className={className}>
        {renderStatus()}
      </section>
    </>
  );
};

export default Status;
