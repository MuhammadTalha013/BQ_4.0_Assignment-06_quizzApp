import { useEffect, useState } from "react";
import Question from "./Question";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
        const data = await res.json();
        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers];
          const randomIndex = Math.floor(Math.random() * (options.length + 1));
          options.splice(randomIndex, 0, q.correct_answer);
          return {
            q: q.question,
            options,
            answer: q.correct_answer,
          };
        });
        setQuestions(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    }
    fetchQuestions();
  }, []);

  function handleAnswer(option) {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  }

  function restartQuiz() {
    setQuestions([]);
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setLoading(true);
    // refetch
    fetch("https://opentdb.com/api.php?amount=10&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers];
          const randomIndex = Math.floor(Math.random() * (options.length + 1));
          options.splice(randomIndex, 0, q.correct_answer);
          return {
            q: q.question,
            options,
            answer: q.correct_answer,
          };
        });
        setQuestions(formatted);
        setLoading(false);
      });
  }

  if (loading) {
    return <p className="text-center">⏳ Loading questions...</p>;
  }

  return (
    <div>
      {!finished ? (
        <Question
          data={questions[current]}
          current={current}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      ) : (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">
            You scored {score} / {questions.length}
          </h2>
          {score >= 6 ? (
            <div>
              <p className="text-green-600 font-semibold">🎉 You Passed! 🎉</p>
              <p className="text-4xl mt-2">😎🔥</p>
            </div>
          ) : (
            <div>
              <p className="text-red-600 font-semibold">💀 You Failed! 💀</p>
              <p className="text-4xl mt-2">🤣👉</p>
            </div>
          )}
          <button
            onClick={restartQuiz}
            className="mt-4 px-4 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600"
          >
            🔄 Restart
          </button>
        </div>
      )}
    </div>
  );
}
