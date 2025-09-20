import React, { useState } from 'react'
import "./App.css"
import ChatHeader from './components/ChatHeader/ChatHeader'
import ChatBody from './components/ChatBody/ChatBody'

type ChatMessage = {
  role: "user" | "model";
  text: string;
};

type GeminiMessage = {
  role: "user" | "model";
  parts: {text: string}[];
}

const App : React.FC = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])

  if(!chatHistory) return <div>Hi there</div>

  const updateHistory = (text: string) => {
    setChatHistory(prev => [...prev.filter(message => message.text != "Thinking..."), {role: "model", text}])
  }

  const generateBotResponse = async(history: ChatMessage[]) => {

    const GeminiHistory : GeminiMessage[] = history.map(({role, text}) => ({
      role: role === "model" ? "model" : "user",
      parts: [{text}],
    }))

    const APIRequestOptions = {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({contents: GeminiHistory})
    }

    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`, APIRequestOptions)
      const data = await response.json()
      const apiResponse = data.candidates[0].content.parts[0].text.
      replace(/\*\*(.*?)\*\*/g, "$1").trim();
      updateHistory(apiResponse)

    }catch(error){
      console.log(error)
    }
  }
  
  return (
    <div className='container'>
      <div className="chatbot-popup">
        <ChatHeader/>
        <ChatBody setChatHistory={setChatHistory} chatHistory={chatHistory} generateBotResponse={generateBotResponse}/>
      </div>
    </div>
  )
}

export default App
