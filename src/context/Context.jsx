import { createContext, useState } from "react";
import { marked } from 'marked';
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Configure marked for better output
  marked.setOptions({
    breaks: true,
    gfm: true,
    headerIds: false,
    mangle: false
  });

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
    setRecentPrompt("");
    setIsStreaming(false);
  };

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setIsStreaming(true);

    try {
      let finalPrompt = prompt || input;
      
      if (!prompt) {
        setPrevPrompts(prev => [...prev, input]);
      }
      
      setRecentPrompt(finalPrompt);
      setLoading(false);

      // Start streaming
      let accumulatedText = "";
      const generator = main(finalPrompt);

      for await (const chunk of generator) {
        accumulatedText += chunk;
        // Convert markdown to HTML in real-time
        const formattedHtml = marked(accumulatedText);
        setResultData(formattedHtml);
      }

      setIsStreaming(false);
      setInput("");
      
    } catch (error) {
      setLoading(false);
      setIsStreaming(false);
      setResultData("Sorry, there was an error processing your request. Please try again.");
      console.error("Streaming error:", error);
    }
  };

  const value = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
    recentPrompt,
    isStreaming
  };

  return (
    <Context.Provider value={value}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
