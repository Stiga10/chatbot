import  getChatBot from "../Common/chatbot.js";
import { useState } from "react";


function ChatInput({chatMessagesData, setChatMessagesData}){
  const Chatbot = getChatBot();
  const [inputText, setInputText] = useState('');
  function enterChar(event){
    setInputText(event.target.value);
  }

  function sendMessage(){
    const newChatMessages = [
      ...chatMessagesData, 
      {
      message:inputText, 
      sender:"user",
       id: Math.floor(Math.random() * 100)
    }
      ];
    setChatMessagesData(newChatMessages);
    
      const fromBot = Chatbot.getResponse(inputText);
      setInputText('');
      
      setChatMessagesData([
      ...newChatMessages, 
      {
      message:fromBot, 
      sender:"robot",
       id: Math.floor(Math.random() * 100)
    }
      ]);
  }
  return (
    <div className="chat-input-conteiner">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={enterChar}
        value={inputText}
        className="chat-input"
        />
     <button onClick={sendMessage} className="send-button">
        Send
      </button>
    </div>
    
    );
}

export default ChatInput