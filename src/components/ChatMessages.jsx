
import ChatMessage from "./ChatMessage";

function ChatMessages({chatMessagesData}){

  return (
    <>
      {chatMessagesData.map((chatMessage)=>{
    return (
       <ChatMessage 
          message={chatMessage.message}
          sender={chatMessage.sender}
          key={chatMessage.id}
        />
      );
  }
  )}
    </>
    
  
  );
}


export default ChatMessages