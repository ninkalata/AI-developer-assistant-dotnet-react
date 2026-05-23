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

      setMessages((prevMessages) => [...prevMessages, userMessage, aiResponse]);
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
      userMessage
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
   

// =========================
  // UI
  // =========================


    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "30px",
        fontFamily: "Arial"
      }}
    >

      <div
        style={{
          maxWidth: "1100px",
          margin: "auto"
        }}
      >

        {/* HEADER */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
              color:
                "rgba(20,112,223,0.84)"
            }}
          >
            AI Developer Assistant
          </h1>

        </div>

        {/* MAIN CARD */}

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "25px",
            boxShadow:
              "0px 4px 20px rgba(0,0,0,0.4)"
          }}
        >

          {/* MODE */}

          <label>
            Select AI Mode
          </label>

          <br />
          <br />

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
          {/* INTERVIEW MODE */}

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
                  width: "100%",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "none",
                  marginBottom: "20px"
                }}
              >

                <option value="">
                  Select Technology
                </option>

                <option value=".NET">
                  .NET
                </option>

                <option value="React">
                  React
                </option>

                <option value="AWS">
                  AWS
                </option>

                <option value="SQL">
                  SQL
                </option>

                <option value="Gen AI">
                  Gen AI
                </option>

              </select>

            

{/* DIFFICULTY SELECT */}

          {mode === "interview" && (
            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(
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
              <option value="beginner">
                Beginner
              </option>
              <option value="intermediate">
                Intermediate
              </option>
              <option value="advanced">
                Advanced
              </option>
            </select>
          )}

  <button
                onClick={
                  startInterview
                }
                 disabled={loading}
                style={{
                  backgroundColor:
                    "#2563eb",

                  color: "white",

                  padding:
                    "14px 24px",

                  border: "none",

                  borderRadius:
                    "10px",

                  fontSize: "16px",

                  cursor: "pointer",

                  marginBottom:
                    "20px"
                }}    
              >
                {loading
                  ? "Interviwer Thinking..."
                  : "Start Interview"}
              </button>
            </>

            

          )}
          {/* FILE UPLOAD */}

            {mode ===
            "FileContent" && (

            <>

              <br />

              <input
                type="file"
                onChange={(e) => {

                  const file =
                    (
                      e.target as HTMLInputElement
                    ).files?.[0];

                  if (file) {

                    const reader =
                      new FileReader();

                    reader.onload =
                      (event) => {

                        const content =
                          event.target
                            ?.result as string;

                        setFileContent(
                          content.substring(
                            0,
                            1000
                          )
                        );
                      };

                    reader.readAsText(
                      file
                    );
                  }
                }}
                style={{
                  marginBottom:
                    "20px",
                  color: "white"
                }}
              />

            </>

          )}

          {/* NORMAL INPUT */}

          {mode !==
            "interview" && (

            <>

              <textarea
                rows={8}
                value={code}
                onChange={(e) =>
                  setCode(
                    (
                      e.target as HTMLTextAreaElement
                    ).value
                  )
                }
                placeholder="Ask anything..."
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius:
                    "12px",
                  border: "none",
                  resize: "none",
                  fontSize: "16px",
                  backgroundColor:
                    "#334155",
                  color: "white"
                }}
              />

              <br />
              <br />

              <button
                onClick={askAI}
                disabled={loading}
                style={{
                  backgroundColor:
                    "#2563eb",
                  color: "white",
                  padding:
                    "14px 24px",
                  border: "none",
                  borderRadius:
                    "10px",
                  fontSize: "16px",
                  cursor: "pointer"
                }}
              >
                {loading
                  ? "AI Thinking..."
                  : "Ask AI"}
              </button>
            </>
          )}

           {/* CURRENT QUESTION */}

{question && (

  <div
    style={{
      backgroundColor: "#334155",
      padding: "20px",
      borderRadius: "12px",
      marginBottom: "20px"
    }}
  >

    <h3
      style={{
        marginBottom: "10px",
        color: "#60a5fa"
      }}
    >
      Interview Question
    </h3>

    <ReactMarkdown>
      {question}
    </ReactMarkdown>

  </div>

)}

{/* ANSWER INPUT */}

{question && (

  <>

    <textarea
      rows={6}
      value={answer}
      onChange={(e) =>
        setAnswer(
          e.currentTarget.value
        )
      }
      placeholder="Write your answer here..."
      style={{
        width: "100%",
        padding: "15px",
        borderRadius: "12px",
        border: "none",
        resize: "none",
        fontSize: "16px",
        backgroundColor: "#334155",
        color: "white",
        marginBottom: "20px"
      }}
    />

    <button
      onClick={evaluateAnswer}
      disabled={loading}
      style={{
        backgroundColor: "#16a34a",
        color: "white",
        padding: "14px 24px",
        border: "none",
        borderRadius: "10px",
        fontSize: "16px",
        cursor: "pointer"
      }}
    >
      {loading
        ? "Evaluating..."
        : "Submit Answer"}
    </button>

  </>

)}

        </div>

        {/* CHAT MESSAGES */}

        <div>

          {messages.map(
            (msg, index) => (

              <div
                key={index}
                style={{
                  marginBottom:
                    "20px",

                  padding: "20px",

                  borderRadius:
                    "16px",

                  backgroundColor:
                    msg.role === "user"
                      ? "#2563eb"
                      : "#1e293b",

                  boxShadow:
                    "0px 4px 12px rgba(0,0,0,0.3)"
                }}
              >

                <div
                  style={{
                    marginBottom:
                      "10px",

                    fontWeight:
                      "bold",

                    fontSize:
                      "18px"
                  }}
                >
                  {msg.role ===
                  "user"
                    ? "You"
                    : "AI Assistant"}
                </div>

                <div
                  style={{
                    lineHeight:
                      "1.7",

                    whiteSpace:
                      "pre-wrap"
                  }}
                >

                  <ReactMarkdown>
                    {msg.message}
                  </ReactMarkdown>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}

export default App;