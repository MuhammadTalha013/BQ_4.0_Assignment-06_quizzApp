import Quiz from "./Quiz";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 p-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">🤓 Quiz Time!</h1>
        <Quiz />
      </div>
    </div>
  );
}

export default App;
