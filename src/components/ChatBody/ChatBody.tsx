import React, { useEffect, useRef } from 'react'
import ChatBotIcon from '../ChatBotIcon/ChatBotIcon'
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./ChatBody.css"

type ChatMessage = {
    role: "user" | "model";
    text: string;
}

type chatBodyPropType = {
    setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>
    chatHistory: ChatMessage[]
    generateBotResponse: (history: ChatMessage[]) => void
}

const ChatBody : React.FC<chatBodyPropType> = ({setChatHistory, chatHistory, generateBotResponse}) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const chatBodyRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        chatBodyRef.current?.scrollTo({top: chatBodyRef.current.scrollHeight, behavior: "smooth"})
    }, [chatHistory])

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const userMessage = inputRef.current?.value.trim() || ""

        setChatHistory(history => [...history, {role: "user", text: userMessage}])
        setTimeout(() => {
            setChatHistory((history) => [...history, {role: "model", text: "Thinking..."}])
            generateBotResponse([...chatHistory, {role: "user", text: userMessage}])
        }, 500);
        
        inputRef.current!.value = ""
    }
  
  return (
    <div className="chatmessage">

    {/* Chat-Body */}
    <div ref={chatBodyRef} className="chatbot-body">

        <div className="message bot-message">
        <ChatBotIcon/>
            <p className="message-text">Hey there <br /> How can I help you today?</p>
        </div>

        {chatHistory.map((chat, index) => {
            return (
            <div key={index} className={`message ${chat.role === "model" ? 'bot' : 'user'}-message`}>
            {chat.role === "model" && <ChatBotIcon/>}
           <p className="message-text">
            <ReactMarkdown
            components={{
                 p: ({ node, ...props }) => <span    {...props} className="inline-text" />,
                code({ inline, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || "");
                return !inline && match ? (
                    <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                    >
                    {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                ) : (
                    <code className={className} {...props}>
                    {children}
                    </code>
                );
                }
            }}
            >
            {chat.text}
            </ReactMarkdown>

           </p>
        </div>
            )
        })}

    </div>

    <div className="chatbot-footer">
        <form action="#" className="form-body" onSubmit={handleFormSubmit}>
        <input ref={inputRef} type="text" className="form-input" placeholder='Write a message...' required/>
        <button className="material-symbols-rounded">send</button>
        </form>
    </div>

    </div>
  )
}

export default ChatBody
