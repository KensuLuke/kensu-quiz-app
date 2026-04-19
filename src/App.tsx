import { useEffect, useState } from "react";

// ================= DEFAULT CONFIG =================
const DEFAULT_CONFIG = {
  categories: [
    "Old Testament",
    "New Testament",
    "Bible Heroes",
    "Bible Miracles",
    "Books of the Bible",
  ],
  values: [100, 200, 300, 400, 500],
  timeLimit: 30,
  editingLocked: false,
};

const buildQuestions = (categories, values) =>
  categories.flatMap((cat, col) =>
    values.map((val, row) => ({
      id: `${col}-${row}`,
      category: cat,
      value: val,
      question: `${cat} Question for ${val} points`,
      used: false,
    })),
  );

const DEFAULT_PLAYERS = Array.from({ length: 5 }).map((_, i) => ({
  id: i + 1,
  name: `Player ${i + 1}`,
  score: 0,
}));

export default function QuizGame() {
  const [config, setConfig] = useState(
    () =>
      JSON.parse(localStorage.getItem("config") || "null") || DEFAULT_CONFIG,
  );

  const [players, setPlayers] = useState(
    () =>
      JSON.parse(localStorage.getItem("players") || "null") || DEFAULT_PLAYERS,
  );

  const INITIAL_QUESTIONS = [
    // Old Testament
    {
      id: "0-0",
      category: "Old Testament",
      value: 100,
      question:
        "On which day of creation did God create the sun, moon, and stars?",
      answer: "The fourth day",
      used: false,
    },
    {
      id: "0-1",
      category: "Old Testament",
      value: 200,
      question:
        "What was the original name of Abraham's wife before God changed it to Sarah?",
      answer: "Sarai",
      used: false,
    },
    {
      id: "0-2",
      category: "Old Testament",
      value: 500,
      question: "How old was Noah when the flood began according to Genesis?",
      answer: "600 years old",
      used: false,
    },
    {
      id: "0-3",
      category: "Old Testament",
      value: 1000,
      question:
        "Who was the prophet that Elijah passed his mantle to before being taken up to heaven in a whirlwind?",
      answer: "Elisha",
      used: false,
    },
    {
      id: "0-4",
      category: "Old Testament",
      value: 2000,
      question:
        "What was the name of the Babylonian king who saw the handwriting on the wall during his feast?",
      answer: "Belshazzar",
      used: false,
    },

    // New Testament
    {
      id: "1-0",
      category: "New Testament",
      value: 100,
      question: "Who was the father of John the Baptist?",
      answer: "Zechariah",
      used: false,
    },
    {
      id: "1-1",
      category: "New Testament",
      value: 200,
      question:
        "What was the name of the pool where Jesus healed the man who had been ill for 38 years?",
      answer: "Bethesda",
      used: false,
    },
    {
      id: "1-2",
      category: "New Testament",
      value: 500,
      question:
        "Which disciple walked on water toward Jesus but began to sink due to doubt?",
      answer: "Peter",
      used: false,
    },
    {
      id: "1-3",
      category: "New Testament",
      value: 1000,
      question:
        "What was the name of the island where Paul was shipwrecked while sailing to Rome?",
      answer: "Malta",
      used: false,
    },
    {
      id: "1-4",
      category: "New Testament",
      value: 2000,
      question:
        "Which New Testament epistle was written by the brother of Jesus?",
      answer: "James",
      used: false,
    },

    // Bible Heroes
    {
      id: "2-0",
      category: "Bible Heroes",
      value: 100,
      question:
        "Who gave a faithful report about the land of Canaan along with Joshua?",
      answer: "Caleb",
      used: false,
    },
    {
      id: "2-1",
      category: "Bible Heroes",
      value: 200,
      question:
        "Who was the Moabite woman who became the great-grandmother of King David?",
      answer: "Ruth",
      used: false,
    },
    {
      id: "2-2",
      category: "Bible Heroes",
      value: 500,
      question: "Which judge killed 600 Philistines using only an oxgoad?",
      answer: "Shamgar",
      used: false,
    },
    {
      id: "2-3",
      category: "Bible Heroes",
      value: 1000,
      question:
        "Which prophet was thrown into a lions' den for continuing to pray to God?",
      answer: "Daniel",
      used: false,
    },
    {
      id: "2-4",
      category: "Bible Heroes",
      value: 2000,
      question:
        "Which king of Judah discovered the Book of the Law in the temple and led major reforms?",
      answer: "Josiah",
      used: false,
    },

    // Bible Miracles
    {
      id: "3-0",
      category: "Bible Miracles",
      value: 100,
      question: "What did Jesus use to heal the blind man at Bethsaida?",
      answer: "Spit (and mud)",
      used: false,
    },
    {
      id: "3-1",
      category: "Bible Miracles",
      value: 200,
      question:
        "How many fish were caught in the miraculous catch after Jesus' resurrection?",
      answer: "153",
      used: false,
    },
    {
      id: "3-2",
      category: "Bible Miracles",
      value: 500,
      question: "What miracle did Jesus perform at the wedding feast in Cana?",
      answer: "Turned water into wine",
      used: false,
    },
    {
      id: "3-3",
      category: "Bible Miracles",
      value: 1000,
      question:
        "What happened to the sun and moon when Joshua fought the Amorite kings?",
      answer: "They stood still",
      used: false,
    },
    {
      id: "3-4",
      category: "Bible Miracles",
      value: 2000,
      question:
        "Which prophet made an iron axe head float on the Jordan River?",
      answer: "Elisha",
      used: false,
    },

    // Books of the Bible
    {
      id: "4-0",
      category: "Books of the Bible",
      value: 100,
      question:
        "Which book of the Bible is the only one that does not mention the name of God?",
      answer: "Esther",
      used: false,
    },
    {
      id: "4-1",
      category: "Books of the Bible",
      value: 200,
      question:
        "Which book contains a collection of love poems traditionally attributed to Solomon?",
      answer: "Song of Solomon (or Song of Songs)",
      used: false,
    },
    {
      id: "4-2",
      category: "Books of the Bible",
      value: 500,
      question: "How many books are there in the Protestant Bible in total?",
      answer: "66",
      used: false,
    },
    {
      id: "4-3",
      category: "Books of the Bible",
      value: 1000,
      question:
        "Which Gospel emphasizes Jesus as the Messiah and includes the genealogy from Abraham?",
      answer: "Matthew",
      used: false,
    },
    {
      id: "4-4",
      category: "Books of the Bible",
      value: 2000,
      question:
        "Which prophetic book describes the new covenant that God will write on the hearts of His people?",
      answer: "Jeremiah",
      used: false,
    },
  ];

  const [questions, setQuestions] = useState(
    () =>
      JSON.parse(localStorage.getItem("questions") || "null") ||
      INITIAL_QUESTIONS,
  );

  const [activePlayer, setActivePlayer] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(config.timeLimit);
  const [showSettings, setShowSettings] = useState(false);
  const [buzzedPlayer, setBuzzedPlayer] = useState(null);
  const [showWinner, setShowWinner] = useState(false);

  const selectActivePlayer = (id) => {
    if (!currentQuestion) setActivePlayer(id);
  };

  useEffect(() => {
    localStorage.setItem("config", JSON.stringify(config));
    localStorage.setItem("players", JSON.stringify(players));
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [config, players, questions]);

  useEffect(() => {
    if (!currentQuestion) return;
    if (timeLeft === 0) {
      markAnswer(false);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [currentQuestion, timeLeft]);

  const openQuestion = (q) => {
    if (q.used) return;
    setCurrentQuestion(q);
    setTimeLeft(config.timeLimit);
    setBuzzedPlayer(null);
    setConfig({ ...config, editingLocked: true });
  };

  const markAnswer = (correct) => {
    if (!currentQuestion) return;

    const playerId = buzzedPlayer || activePlayer;
    const value = currentQuestion.value;

    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? { ...p, score: p.score + (correct ? value : -value) }
          : p,
      ),
    );

    setQuestions((prev) =>
      prev.map((q) => (q.id === currentQuestion.id ? { ...q, used: true } : q)),
    );

    setActivePlayer((prev) => (prev % players.length) + 1);
    setCurrentQuestion(null);
    setBuzzedPlayer(null);

    const remaining = questions.filter(
      (q) => !q.used && q.id !== currentQuestion.id,
    );
    if (remaining.length === 0) setShowWinner(true);
  };

  const resetRound = () => {
    setQuestions(buildQuestions(config.categories, config.values));
    setPlayers((p) => p.map((x) => ({ ...x, score: 0 })));
    setConfig({ ...config, editingLocked: false });
    setShowWinner(false);
    setCurrentQuestion(null);
    setBuzzedPlayer(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        Quiz Competition Board
      </h1>

      <div className="flex justify-between mb-4">
        <button
          disabled={config.editingLocked}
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
                className="mt-2 bg-white text-black px-2 py-1 rounded"
              >
                BUZZ
              </button>
            )}
          </div>
        ))}
      </div>

      {/* BOARD */}
      <div className="grid grid-cols-5 gap-2 text-center">
        {config.categories.map((cat, i) => (
          <div key={i} className="font-bold bg-slate-800 p-2">
            {cat}
          </div>
        ))}

        {config.values.map((_, row) =>
          config.categories.map((_, col) => {
            const q = questions.find((x) => x.id === `${col}-${row}`);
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
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded max-w-lg w-full">
            <h2 className="text-xl font-bold mb-2">
              {currentQuestion.category}
            </h2>
            <p className="mb-4">{currentQuestion.question}</p>
            <div className="text-red-600 font-bold mb-4">
              Time Left: {timeLeft}s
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
      {showSettings && !config.editingLocked && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded max-w-2xl w-full overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">Game Settings</h2>

            <label className="block mb-2">Time per question (seconds)</label>
            <input
              type="number"
              className="border p-2 w-full mb-4"
              value={config.timeLimit}
              onChange={(e) =>
                setConfig({ ...config, timeLimit: Number(e.target.value) })
              }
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
            {config.categories.map((cat, col) => (
              <div key={cat} className="mb-4 border p-3 rounded">
                <input
                  className="border p-1 w-full mb-2"
                  value={cat}
                  onChange={(e) => {
                    const updatedCats = [...config.categories];
                    updatedCats[col] = e.target.value;
                    setConfig({ ...config, categories: updatedCats });

                    setQuestions((prev) =>
                      prev.map((q) =>
                        q.category === cat
                          ? { ...q, category: e.target.value }
                          : q,
                      ),
                    );
                  }}
                />

                {config.values.map((_, row) => {
                  const q = questions.find((x) => x.id === `${col}-${row}`);
                  return (
                    <div key={q.id} className="flex gap-2 mb-2">
                      <input
                        type="number"
                        className="border p-1 w-24"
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
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded text-center">
            <h2 className="text-2xl font-bold mb-4">Winner 🎉</h2>
            <p className="text-xl">
              {players.slice().sort((a, b) => b.score - a.score)[0].name}
            </p>
            <button
              onClick={resetRound}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              Start New Round
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
