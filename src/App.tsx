import { useEffect, useRef, useState } from "react";

const CATEGORIES = [
  "Old Testament",
  "New Testament",
  "Bible Heroes",
  "Bible Miracles",
  "Books of the Bible",
];

const VALUES = [100, 300, 500, 1000, 2000];

const INITIAL_QUESTIONS = [
  {
    id: "0-0",
    category: "Old Testament",
    value: 100,
    question:
      "On which day of creation did God create the sun, moon, and stars?",
    answer: "The fourth day",
  },
  {
    id: "0-1",
    category: "Old Testament",
    value: 300,
    question:
      "What was the original name of Abraham's wife before God changed it to Sarah?",
    answer: "Sarai",
  },
  {
    id: "0-2",
    category: "Old Testament",
    value: 500,
    question: "How old was Noah when the flood began according to Genesis?",
    answer: "600 years old",
  },
  {
    id: "0-3",
    category: "Old Testament",
    value: 1000,
    question:
      "Who was the prophet that Elijah passed his mantle to before being taken up to heaven in a whirlwind?",
    answer: "Elisha",
  },
  {
    id: "0-4",
    category: "Old Testament",
    value: 2000,
    question:
      "What was the name of the Babylonian king who saw the handwriting on the wall during his feast?",
    answer: "Belshazzar",
  },
  {
    id: "1-0",
    category: "New Testament",
    value: 100,
    question: "Who was the father of John the Baptist?",
    answer: "Zechariah",
  },
  {
    id: "1-1",
    category: "New Testament",
    value: 300,
    question:
      "What was the name of the pool where Jesus healed the man who had been ill for 38 years?",
    answer: "Bethesda",
  },
  {
    id: "1-2",
    category: "New Testament",
    value: 500,
    question:
      "Which disciple walked on water toward Jesus but began to sink due to doubt?",
    answer: "Peter",
  },
  {
    id: "1-3",
    category: "New Testament",
    value: 1000,
    question:
      "What was the name of the island where Paul was shipwrecked while sailing to Rome?",
    answer: "Malta",
  },
  {
    id: "1-4",
    category: "New Testament",
    value: 2000,
    question:
      "Which New Testament epistle was written by the brother of Jesus?",
    answer: "James",
  },
  {
    id: "2-0",
    category: "Bible Heroes",
    value: 100,
    question:
      "Who gave a faithful report about the land of Canaan along with Joshua?",
    answer: "Caleb",
  },
  {
    id: "2-1",
    category: "Bible Heroes",
    value: 300,
    question:
      "Who was the Moabite woman who became the great-grandmother of King David?",
    answer: "Ruth",
  },
  {
    id: "2-2",
    category: "Bible Heroes",
    value: 500,
    question: "Which judge killed 600 Philistines using only an oxgoad?",
    answer: "Shamgar",
  },
  {
    id: "2-3",
    category: "Bible Heroes",
    value: 1000,
    question:
      "Which prophet was thrown into a lions' den for continuing to pray to God?",
    answer: "Daniel",
  },
  {
    id: "2-4",
    category: "Bible Heroes",
    value: 2000,
    question:
      "Which king of Judah discovered the Book of the Law in the temple and led major reforms?",
    answer: "Josiah",
  },
  {
    id: "3-0",
    category: "Bible Miracles",
    value: 100,
    question: "What did Jesus use to heal the blind man at Bethsaida?",
    answer: "Spit (and mud)",
  },
  {
    id: "3-1",
    category: "Bible Miracles",
    value: 300,
    question:
      "How many fish were caught in the miraculous catch after Jesus' resurrection?",
    answer: "153",
  },
  {
    id: "3-2",
    category: "Bible Miracles",
    value: 500,
    question: "What miracle did Jesus perform at the wedding feast in Cana?",
    answer: "Turned water into wine",
  },
  {
    id: "3-3",
    category: "Bible Miracles",
    value: 1000,
    question:
      "What happened to the sun and moon when Joshua fought the Amorite kings?",
    answer: "They stood still",
  },
  {
    id: "3-4",
    category: "Bible Miracles",
    value: 2000,
    question: "Which prophet made an iron axe head float on the Jordan River?",
    answer: "Elisha",
  },
  {
    id: "4-0",
    category: "Books of the Bible",
    value: 100,
    question:
      "Which book of the Bible is the only one that does not mention the name of God?",
    answer: "Esther",
  },
  {
    id: "4-1",
    category: "Books of the Bible",
    value: 300,
    question:
      "Which book contains a collection of love poems traditionally attributed to Solomon?",
    answer: "Song of Solomon (or Song of Songs)",
  },
  {
    id: "4-2",
    category: "Books of the Bible",
    value: 500,
    question: "How many books are there in the Protestant Bible in total?",
    answer: "66",
  },
  {
    id: "4-3",
    category: "Books of the Bible",
    value: 1000,
    question:
      "Which Gospel emphasizes Jesus as the Messiah and includes the genealogy from Abraham?",
    answer: "Matthew",
  },
  {
    id: "4-4",
    category: "Books of the Bible",
    value: 2000,
    question:
      "Which prophetic book describes the new covenant that God will write on the hearts of His people?",
    answer: "Jeremiah",
  },
];

const DEFAULT_PLAYERS = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: `Player ${i + 1}`,
  score: 0,
}));

const freshQuestions = () =>
  INITIAL_QUESTIONS.map((q) => ({ ...q, used: false }));

export default function QuizGame() {
  const [categories, setCategories] = useState(CATEGORIES);
  const [values] = useState(VALUES);
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);
  const [questions, setQuestions] = useState(freshQuestions);

  const [activePlayer, setActivePlayer] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timeLimit, setTimeLimit] = useState(30);
  const [showSettings, setShowSettings] = useState(false);
  const [buzzedPlayer, setBuzzedPlayer] = useState(null);
  const [showWinner, setShowWinner] = useState(false);
  const [editingLocked, setEditingLocked] = useState(false);

  // Use a ref so the timer callback always sees the latest timeLeft without
  // needing to be recreated on every tick.
  const timeLeftRef = useRef(timeLeft);

  const openQuestion = (q) => {
    if (q.used) return;
    setCurrentQuestion(q);
    setTimeLeft(timeLimit);
    timeLeftRef.current = timeLimit;
    setBuzzedPlayer(null);
    setEditingLocked(true);
  };

  // Timer — only runs while a question is open. Cleared and restarted each
  // time a new question opens, so there's no carry-over from a prior question.
  useEffect(() => {
    if (!currentQuestion) return;

    const interval = setInterval(() => {
      timeLeftRef.current -= 1;
      setTimeLeft(timeLeftRef.current);

      if (timeLeftRef.current <= 0) {
        clearInterval(interval);
        // Call markAnswer via a synthetic "time-up" path to avoid a stale
        // closure on the currentQuestion value.
        setCurrentQuestion((cq) => {
          if (!cq) return null;
          _resolveQuestion(cq, null, false);
          return null;
        });
        setBuzzedPlayer(null);
      }
    }, 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion]);

  // Extracted resolution logic so it can be called both from buttons and from
  // the timer without capturing stale state.
  const _resolveQuestion = (question, buzzed, correct) => {
    const playerId = buzzed ?? activePlayer;
    const value = question.value;

    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? { ...p, score: p.score + (correct ? value : -value) }
          : p,
      ),
    );

    setQuestions((prev) => {
      const next = prev.map((q) =>
        q.id === question.id ? { ...q, used: true } : q,
      );
      // Check for game-over using the already-updated list.
      if (next.every((q) => q.used)) setShowWinner(true);
      return next;
    });

    setActivePlayer((prev) => (prev % players.length) + 1);
  };

  const markAnswer = (correct) => {
    if (!currentQuestion) return;
    _resolveQuestion(currentQuestion, buzzedPlayer, correct);
    setCurrentQuestion(null);
    setBuzzedPlayer(null);
  };

  const resetRound = () => {
    setQuestions(freshQuestions());
    setPlayers((p) => p.map((x) => ({ ...x, score: 0 })));
    setEditingLocked(false);
    setShowWinner(false);
    setCurrentQuestion(null);
    setBuzzedPlayer(null);
    setActivePlayer(1);
  };

  const selectActivePlayer = (id) => {
    if (!currentQuestion) setActivePlayer(id);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        Bible Quiz Competition Board
      </h1>

      <div className="flex justify-between mb-4">
        <button
          disabled={editingLocked}
          onClick={() => setShowSettings(true)}
          className="bg-yellow-600 px-4 py-2 rounded disabled:opacity-50"
        >
          Settings / Edit
        </button>
        <button onClick={resetRound} className="bg-blue-600 px-4 py-2 rounded">
          New Round
        </button>
      </div>

      {/* SCOREBOARD */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {players.map((p) => (
          <div
            key={p.id}
            onClick={() => selectActivePlayer(p.id)}
            className={`p-3 rounded text-center cursor-pointer transition ${
              buzzedPlayer === p.id
                ? "bg-yellow-500"
                : p.id === activePlayer
                  ? "bg-green-600"
                  : "bg-slate-700"
            }`}
          >
            <div className="font-semibold">{p.name}</div>
            <div className="text-xl">{p.score}</div>
            {currentQuestion && !buzzedPlayer && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setBuzzedPlayer(p.id);
                }}
                className="mt-2 bg-white text-black px-2 py-1 rounded text-sm"
              >
                BUZZ
              </button>
            )}
          </div>
        ))}
      </div>

      {/* BOARD */}
      <div className="grid grid-cols-5 gap-2 text-center">
        {categories.map((cat, i) => (
          <div key={i} className="font-bold bg-slate-800 p-2">
            {cat}
          </div>
        ))}

        {values.map((_, row) =>
          categories.map((_, col) => {
            const q = questions.find((x) => x.id === `${col}-${row}`);
            if (!q) return null;
            return (
              <button
                key={q.id}
                onClick={() => openQuestion(q)}
                disabled={q.used}
                className={`p-6 text-xl font-bold rounded ${
                  q.used ? "bg-slate-700 opacity-50" : "bg-blue-600"
                }`}
              >
                {q.value}
              </button>
            );
          }),
        )}
      </div>

      {/* QUESTION MODAL */}
      {currentQuestion && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-10">
          <div className="bg-white text-black p-6 rounded max-w-lg w-full">
            <div className="text-sm text-gray-500 mb-1">
              {currentQuestion.category}
            </div>
            <h2 className="text-xl font-bold mb-3">
              {currentQuestion.question}
            </h2>

            {/* <div className="bg-green-50 border border-green-200 rounded p-3 mb-4">
              <div className="text-xs text-gray-400 mb-1 uppercase tracking-wide">
                Answer
              </div>
              <div className="text-green-800 font-semibold">
                {currentQuestion.answer}
              </div>
            </div> */}

            {buzzedPlayer && (
              <div className="text-yellow-600 font-semibold mb-2">
                {players.find((p) => p.id === buzzedPlayer)?.name} buzzed in!
              </div>
            )}

            <div
              className={`text-2xl font-bold mb-4 ${
                timeLeft <= 10 ? "text-red-600" : "text-slate-700"
              }`}
            >
              {timeLeft}s
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => markAnswer(true)}
                className="flex-1 bg-green-600 text-white p-2 rounded"
              >
                Correct
              </button>
              <button
                onClick={() => markAnswer(false)}
                className="flex-1 bg-red-600 text-white p-2 rounded"
              >
                Incorrect
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {showSettings && !editingLocked && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-10">
          <div className="bg-white text-black p-6 rounded max-w-2xl w-full overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">Game Settings</h2>

            <label className="block mb-2">Time per question (seconds)</label>
            <input
              type="number"
              className="border p-2 w-full mb-4"
              value={timeLimit}
              onChange={(e) => setTimeLimit(Number(e.target.value))}
            />

            <h3 className="font-bold mb-2">Players</h3>
            {players.map((p) => (
              <input
                key={p.id}
                className="border p-2 w-full mb-2"
                value={p.name}
                onChange={(e) =>
                  setPlayers((prev) =>
                    prev.map((x) =>
                      x.id === p.id ? { ...x, name: e.target.value } : x,
                    ),
                  )
                }
              />
            ))}

            <h3 className="font-bold mt-4 mb-2">Categories & Questions</h3>
            {categories.map((cat, col) => (
              <div key={col} className="mb-4 border p-3 rounded">
                {/* Category name */}
                <input
                  className="border p-1 w-full mb-2 font-semibold"
                  value={cat}
                  onChange={(e) => {
                    const updated = [...categories];
                    updated[col] = e.target.value;
                    setCategories(updated);
                    setQuestions((prev) =>
                      prev.map((q) =>
                        q.category === cat
                          ? { ...q, category: e.target.value }
                          : q,
                      ),
                    );
                  }}
                />

                {values.map((_, row) => {
                  const q = questions.find((x) => x.id === `${col}-${row}`);
                  if (!q) return null;
                  return (
                    <div key={q.id} className="flex gap-2 mb-2">
                      <input
                        type="number"
                        className="border p-1 w-20"
                        value={q.value}
                        onChange={(e) =>
                          setQuestions((prev) =>
                            prev.map((x) =>
                              x.id === q.id
                                ? { ...x, value: Number(e.target.value) }
                                : x,
                            ),
                          )
                        }
                      />
                      <input
                        className="border p-1 flex-1"
                        placeholder="Question"
                        value={q.question}
                        onChange={(e) =>
                          setQuestions((prev) =>
                            prev.map((x) =>
                              x.id === q.id
                                ? { ...x, question: e.target.value }
                                : x,
                            ),
                          )
                        }
                      />
                      <input
                        className="border p-1 flex-1"
                        placeholder="Answer"
                        value={q.answer || ""}
                        onChange={(e) =>
                          setQuestions((prev) =>
                            prev.map((x) =>
                              x.id === q.id
                                ? { ...x, answer: e.target.value }
                                : x,
                            ),
                          )
                        }
                      />
                    </div>
                  );
                })}
              </div>
            ))}

            <button
              onClick={() => setShowSettings(false)}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* WINNER MODAL */}
      {showWinner && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-10">
          <div className="bg-white text-black p-6 rounded text-center">
            <h2 className="text-2xl font-bold mb-2">Game Over 🎉</h2>
            <p className="text-xl font-semibold mb-1">
              {[...players].sort((a, b) => b.score - a.score)[0].name}
            </p>
            <p className="text-gray-500 mb-4">
              {[...players].sort((a, b) => b.score - a.score)[0].score} points
            </p>
            <button
              onClick={resetRound}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Start New Round
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
