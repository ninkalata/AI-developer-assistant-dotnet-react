import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

type ChatMessage = {
  role: string;
  message: string;
};

function App() {
    // =========================
    // STATES
    // =========================
  
    const [mode, setMode] =
      useState("chat");
  
    const [code, setCode] =
      useState("");
  
    const [tech, setTech] =
      useState("");
  
    const [question, setQuestion] =
      useState("");
  
    const [answer, setAnswer] =
      useState("");
  
    const [messages, setMessages] =
      useState<ChatMessage[]>([]);
  
    const [response, setResponse] =
      useState("");
  
    const [fileContent, setFileContent] =
      useState("");

    const [difficulty, setDifficulty] =
      useState("benginer");
  
    const [loading, setLoading] =
      useState(false);

  // =========================
  // NORMAL CHAT / REVIEW /
  // DOCUMENT READER
  // =========================
   const askAI = async () => {

    try {

      setLoading(true);
      const userMessage = {
        role: "user",
        message: code,
      };
      
      setMessages((prevMessages) => [...prevMessages, userMessage]);

      const conversationHistory =
  messages.map(x =>
    `${x.role}: ${x.message}`)
    .join("\n");

let requestBody: any = {};

if (mode === "review") {

  requestBody = {
    code: code,
  
  };

} else if (mode === "FileContent") {

  requestBody = {
    prompt: code,
    history: conversationHistory,
    fileContent: fileContent
  };
}
else if (mode === "interview") {

  requestBody = {
    question: question,
    answer: answer,
    tech: tech
  };
}
else {
  requestBody = {
    prompt: code,
   history: conversationHistory,
    fileContent: fileContent
  };
}

console.log("Request Body:", requestBody);
console.log("Mode:", mode);
      const apiUrl =  `https://localhost:7000/api/chat/${mode}` ;
      console.log("API URL:", apiUrl);
      //const result = await axios.post(apiUrl, { prompt : code , code: code });
      const result = await axios.post(
 apiUrl,
  requestBody
);

      const aiResponse = {
        role: "assistant",
        message: result.data.aiResponse || "No response from AI.",
      }

      setMessages((prevMessages) => [...prevMessages, aiResponse]);
      setResponse(result.data.aiResponse);
      setCode("")
    } catch (error) {
      console.error('Error fetching data:', error);
      setResponse('An error occurred while fetching data.');
    } finally {
      setLoading(false);
    }
  };

    // =========================
  // START INTERVIEW
  // =========================

const startInterview = async () => {

  try {

    setLoading(true);

    const userMessage = {
      role: "user",
      message: tech
    };

    setMessages((prevMessages) => [
      ...prevMessages,
    ]);

    const requestBody = {
      question: tech,
        answer: "",
        difficulty: difficulty
    };

    const apiUrl =
      "https://localhost:7000/api/chat/interview";

    const result = await axios.post(
      apiUrl,
      requestBody
    );

    const aiResponse = {
      role: "assistant",
      message:
        result.data.aiResponse ||
        "No response from AI."
    };

    setMessages((prevMessages) => [
      ...prevMessages,
      aiResponse
    ]);

    setQuestion(result.data.aiResponse);

  } catch (error) {

    console.error(
      "Interview Error:",
      error
    );

  } finally {

    setLoading(false);

  }
};

  // =========================
  // EVALUATE ANSWER
  // =========================

 
  const evaluateAnswer =
    async () => {

      try {

        setLoading(true);

        const userMessage = {
          role: "user",
          message: answer
        };

        setMessages(
          (prevMessages) => [
            ...prevMessages,
            userMessage
          ]
        );

        const requestBody = {
          question: question,
          answer: answer,
          difficulty: difficulty
        };

        const apiUrl =
          "https://localhost:7000/api/chat/evaluate";

        const result =
          await axios.post(
            apiUrl,
            requestBody
          );

        const aiResponse = {
          role: "assistant",
          message:
            result.data.aiResponse
        };

        setMessages(
          (prevMessages) => [
            ...prevMessages,
            aiResponse
          ]
        );

        setAnswer("");

      }
      catch (error) {

        console.error(
          "Evaluation Error:",
          error
        );
      }
      finally {

        setLoading(false);

      }
    };

 return (
  <div
    style={{
      display: "flex",
      height: "100vh",
      background: "#343541",
      color: "white",
      overflow: "hidden",
      fontFamily: "sans-serif"
    }}
  >
    {/* SIDEBAR */}

    <div
      style={{
        width: "260px",
        background: "#202123",
        padding: "20px",
        borderRight: "1px solid #444",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}
    >
      {/* <h2 style={{ margin: 0 , }}>AI Assistant</h2> */}

      <select
            value={mode}
            onChange={(e) =>
              setMode(
                e.currentTarget.value
              )
            }
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
              marginBottom: "20px"
            }}
          >

            <option value="chat">
              General Chat
            </option>

            <option value="review">
              Code Review
            </option>

            <option value="FileContent">
              Document Reader
            </option>

            <option value="interview">
              AI Interviewer
            </option>

          </select>

      {mode === "interview" && (
        <>
          <select
            value={tech}
            onChange={(e) =>
                  setTech(
                    e.currentTarget.value
                  )
                }
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#343541",
              color: "white"
            }}
          >
            <option value="">Technology</option>
            <option value=".NET">.NET</option>
            <option value="React">React</option>
            <option value="AWS">AWS</option>
            <option value="SQL">SQL</option>
            <option value="Gen AI">Gen AI</option>
          </select>

          <select
            value={difficulty}
            onChange={(e) =>
                setDifficulty(
                  e.currentTarget.value
                )
              }
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#343541",
              color: "white"
            }}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">
              Intermediate
            </option>
            <option value="advanced">Advanced</option>
          </select>

          <button
            onClick={startInterview}
            style={{
              padding: "12px",
              background: "#10a37f",
              border: "none",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer"
            }}
          >
            Start Interview
          </button>
        </>
      )}

        {/* FILE INPUT */}

        {mode === "FileContent" && (
          <input
            type="file"
            onChange={(e) => {
              const file =
                (e.target as HTMLInputElement)
                  .files?.[0];

              if (file) {
                const reader =
                  new FileReader();

                reader.onload = (event) => {
                  const content =
                    event.target
                      ?.result as string;

                  setFileContent(content);
                };

                reader.readAsText(file);
              }
            }}
            style={{
              marginBottom: "15px",
              color: "white"
            }}
          />
        )}

    </div>

    {/* MAIN CHAT AREA */}

    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100vh"
      }}
    >
      {/* HEADER */}

      <div
        style={{
          padding: "20px",
          borderBottom: "1px solid #444",
          fontSize: "20px",
          fontWeight: "bold",
          background: "#343541"
        }}
      >
        AI Assistant
      </div>

      {/* CHAT MESSAGES */}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.role === "user"
                  ? "flex-end"
                  : "flex-start"
            }}
          >
            <div
              style={{
                maxWidth: "75%",
                padding: "16px",
                borderRadius: "14px",
                background:
                  msg.role === "user"
                    ? "#10a37f"
                    : "#444654",
                lineHeight: "1.7",
                fontSize: "15px"
              }}
            >
              <ReactMarkdown>
                {msg.message}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {/* CURRENT INTERVIEW QUESTION */}

        {question && mode === "interview" && (
          <div
            style={{
              background: "#444654",
              padding: "20px",
              borderRadius: "12px"
            }}
          >
            <h3>Interview Question</h3>

            <ReactMarkdown>
              {question}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {/* INPUT AREA */}

      <div
        style={{
          padding: "20px",
          borderTop: "1px solid #444",
          background: "#343541"
        }}
      >
      
        {/* INTERVIEW ANSWER */}

        {mode === "interview" ? (
          <>
            <textarea
              rows={4}
              value={answer}
              onChange={(e) =>
                setMode(
                e.currentTarget.value
              )
              }
              placeholder="Write your answer..."
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "none",
                resize: "none",
                background: "#40414f",
                color: "white",
                fontSize: "15px"
               }}
            />

            <button
              onClick={evaluateAnswer}
              disabled={loading}
              style={{
                marginTop: "10px",
                padding: "12px 20px",
                background: "#10a37f",
                border: "none",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer"
              }}
            >
              {loading
                ? "Evaluating..."
                : "Submit Answer"}
            </button>
          </>
        ) : (
          <>
            <textarea
              rows={3}
              value={code}
              onChange={(e) =>
                 setCode(
                    (
                      e.target as HTMLTextAreaElement
                    ).value
                  )
              }
              placeholder="Send a message..."
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "none",
                resize: "none",
                background: "#40414f",
                color: "white",
                fontSize: "15px"
              }}
            />

            <button
              onClick={askAI}
              disabled={loading}
              style={{
                marginTop: "10px",
                padding: "12px 20px",
                background: "#10a37f",
                border: "none",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer"
              }}
            >
              {loading
                ? "Thinking..."
                : "Send"}
            </button>
          </>
        )}
      </div>
    </div>
  </div>
);
}

export default App;