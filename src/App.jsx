import { useState } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";



function App() {
const [currentQuestion, setCurrentQuestion] = useState(0);
const [answer, setAnswer] = useState("");
const [mode, setMode] = useState("");
const [feedback, setFeedback] = useState("");
const [score, setScore] = useState(0);
const [submitted, setSubmitted] = useState(false);
const [finished, setFinished] = useState(false);
const {
  transcript,
  listening,
  resetTranscript,
  browserSupportsSpeechRecognition,
} = useSpeechRecognition();

if (!browserSupportsSpeechRecognition) {
  return <h1>Browser doesn't support Speech Recognition.</h1>;
}

const questions = {
HR: [
"Tell me about yourself.",
"What are your strengths?"
],
AIML: [
"What is Machine Learning?",
"Difference between Supervised and Unsupervised Learning?"
],
Python: [
"What is a List?",
"What is a Tuple?"
],
DBMS: [
"What is Normalization?",
"Explain ACID Properties."
],
Cloud: [
"What is AWS?",
"What is EC2?"
]
};

if (!mode) {
return ( <div className="min-h-screen bg-slate-900 flex items-center justify-center"> <div className="bg-slate-800 p-10 rounded-3xl text-center"> <h1 className="text-5xl text-white font-bold mb-8">
🎤 AI Interview Coach </h1>
 

      <h2 className="text-white text-xl mb-6">
        test questions for HR,AIML,PYTHON,DBMS,CLOUD
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <button
          onClick={() => setMode("HR")}
          className="bg-blue-600 text-white p-4 rounded-xl"
        >
          HR
        </button>

        <button
          onClick={() => setMode("AIML")}
          className="bg-green-600 text-white p-4 rounded-xl"
        >
          AIML
        </button>

        <button
          onClick={() => setMode("Python")}
          className="bg-yellow-600 text-white p-4 rounded-xl"
        >
          Python
        </button>

        <button
          onClick={() => setMode("DBMS")}
          className="bg-purple-600 text-white p-4 rounded-xl"
        >
          DBMS
        </button>

        <button
          onClick={() => setMode("Cloud")}
          className="bg-cyan-600 text-white p-4 rounded-xl col-span-2"
        >
          Cloud Computing
        </button>

      </div>
    </div>
  </div>
);

}



const progress =
((currentQuestion + 1) / questions[mode].length) * 100;

const handleSubmit = async () => {
if (answer.trim() === "") {
alert("Please answer the question first!");
return;
}

try {
  const response = await fetch(
    "http://127.0.0.1:5000/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        answer: answer,
      }),
    }
  );

  const data = await response.json();

  setFeedback(data.feedback);
  setScore(score + data.score);
  setSubmitted(true);

} catch (error) {
  alert("Backend not running!");
}


};

if (finished) {
return ( <div className="min-h-screen bg-slate-900 flex items-center justify-center"> <div className="bg-slate-800 p-10 rounded-3xl text-center text-white">


      <h1 className="text-5xl font-bold mb-6">
        🎉 Interview Completed
      </h1>

      <h2 className="text-3xl mb-4">
        Total Score: {score}
      </h2>

      <h2 className="text-2xl mb-6">
        Average Score:
        {(score / questions[mode].length).toFixed(1)}
      </h2>

    </div>
  </div>
);


}

return ( <div className="min-h-screen bg-slate-900 flex items-center justify-center"> <div className="bg-slate-800 p-10 rounded-3xl text-center text-white w-full max-w-3xl">

    <h1 className="text-4xl font-bold mb-6">
      {mode} Interview
    </h1>

    <div className="mb-6">

      <div className="flex justify-between mb-2">
        <span>
          Question {currentQuestion + 1} / {questions[mode].length}
        </span>

        <span>
          {Math.round(progress)}%
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

    </div>

    <div className="bg-slate-700 p-4 rounded-xl mb-4">
      <h3>Current Score</h3>
      <p className="text-3xl text-green-400">
        {score}
      </p>
    </div>

    <h2 className="text-2xl mb-6">
      {questions[mode][currentQuestion]}
    </h2>

    <textarea
      value={answer || transcript}
      onChange={(e) => setAnswer(e.target.value)}
      placeholder="Type your answer..."
      className="w-full p-4 rounded-xl bg-slate-700 text-white mb-4"
    />

    {feedback && (
      <div className="bg-slate-700 p-4 rounded-xl mt-4 mb-4">
        <h3>Feedback</h3>
        <p>{feedback}</p>
      </div>
    )}

    <div className="flex gap-3 justify-center mt-4 flex-wrap">

      <button
  onClick={() =>
    SpeechRecognition.startListening({
      continuous: true,
      language: "en-IN",
    })
  }
  className="bg-green-600 px-6 py-3 rounded-xl"
>
  🎤 Start Speaking
</button>

<button
  onClick={() => SpeechRecognition.stopListening()}
  className="bg-red-600 px-6 py-3 rounded-xl"
>
  ⏹ Stop
</button>

<button
  onClick={resetTranscript}
  className="bg-yellow-600 px-6 py-3 rounded-xl"
>
  🔄 Clear
</button>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 px-6 py-3 rounded-xl"
      >
        Submit Answer
      </button>

      <button
        onClick={() => {
          if (!submitted) {
            alert("Submit your answer first!");
            return;
          }

          if (currentQuestion < questions[mode].length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setAnswer("");
            setFeedback("");
            setSubmitted(false);
          } else {
            setFinished(true);
          }
        }}
        className="bg-green-600 px-6 py-3 rounded-xl"
      >
        Next Question
      </button>

    </div>
  <p className="text-white mt-4 text-center">
  {listening
    ? "🎙 Listening..."
    : "🎤 Microphone Stopped"}
  </p>
  </div>
</div>


  );
}


export default App;
