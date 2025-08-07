import { useEffect, useState } from 'react';
import './App.css';

const wordEmojiMap = [
  { word: "a cook", emoji: "👨🏽‍🍳" },
  { word: "a student", emoji: "📚" },
  { word: "a developer", emoji: "💻" },
  {word: "looking for a co-op!", emoji: "💼"},
  { word: "a designer", emoji: "🎨" },
  { word: "a problem-solver", emoji: "🤔" },
  { word: "an athlete", emoji: "🏋🏽‍♂️" },
  { word: "a foodie", emoji: "🍔" },
  { word: "a friend", emoji: "🤗" },
  { word: "a traveller", emoji: "🌎" }
];

function Typewriter() {
  const [display, setDisplay] = useState("I am");

  useEffect(() => {
    let isMounted = true;

    const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

    async function loop() {
        let idx=0;
      while (isMounted) {
        const { word, emoji } = wordEmojiMap[idx];

        // Type dots
        for (let i = 1; i <= 3; i++) {
          setDisplay(`I am ${'.'.repeat(i)}`);
          await sleep(300);
        }

        // Type letters
        for (let i = 0; i <= word.length; i++) {
          setDisplay(`I am ${word.slice(0, i)}`);
          await sleep(100);
        }

        // Highlight one by one
        for (let i = 1; i <= word.length; i++) {
          setDisplay(
            <>
              I am <span className="highlight">{word.slice(0, i)}</span>
              {word.slice(i)}
            </>
          );
          await sleep(300);
        }

        // Show emoji
        await sleep(100);
        setDisplay(`I am ${emoji}`);

        await sleep(700);
        setDisplay("I am");
        await sleep(100);

        idx = (idx + 1) % wordEmojiMap.length;

    };
    }
    loop();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <p id="typewriter" className="typewriter">
      {display}
    </p>
  );
}

export default Typewriter;
