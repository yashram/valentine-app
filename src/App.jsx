import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./App.css";

function App() {
  const [noPos, setNoPos] = useState({ top: "60%", left: "55%" });
  const [yesClicked, setYesClicked] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const resize = () =>
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const moveNoButton = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;

    setNoPos({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  return (
    <div className="page">
      {yesClicked && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
        />
      )}

      <div className="content">
        <img
          src="https://media.giphy.com/media/l4pTfx2qLszoacZRS/giphy.gif"
          alt="heart"
          className="heart-gif"
        />

        <h1>Budikow...Will you be my Valentine? 💘</h1>

        {!yesClicked ? (
          <>
            <button className="yes-btn" onClick={() => setYesClicked(true)}>
              Yes 💖
            </button>

            <button
              className="no-btn"
              style={{ top: noPos.top, left: noPos.left }}
              onMouseEnter={moveNoButton}
              onMouseMove={moveNoButton}
              onClick={moveNoButton}
            >
              No 💔
            </button>
          </>
        ) : (
          <h2 className="success-text">Yayyyy!!! 💞🥰</h2>
        )}
      </div>
    </div>
  );
}

export default App;
