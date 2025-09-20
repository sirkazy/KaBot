import React from 'react'
import ChatBotIcon from '../ChatBotIcon/ChatBotIcon'
import "./ChatHeader.css"

const ChatHeader : React.FC = () => {
  return ( 
    // {/* ChatBot-Navbar */}
    <div className="chatbot-header">
        <div className="header-info">
        <ChatBotIcon/>
        <h2 className='logo-text'>KaBot</h2>
        </div>
        <button className="material-symbols-rounded">keyboard_arrow_down</button>
    </div>
  )
}

export default ChatHeader
