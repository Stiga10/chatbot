function ChatMessage({message, sender}){
  return (
    <div className={
    sender === 'user'
    ? 'chat-message-user'
    :'chat-message-robot'
    }>
        {sender === 'robot' && (
        <img src='https://static.vecteezy.com/system/resources/previews/020/047/211/non_2x/office-worker-graphic-clipart-design-free-png.png' 
        width="40" />
        )}
        <div className="chat-message-text">
          {message} 
        </div>  
        
        {sender === 'user' && (
        <img src='https://png.pngtree.com/png-vector/20190419/ourmid/pngtree-vector-business-men-icon-png-image_956508.jpg' 
        width="40" />
        )}
    </div>
    
    
    );
}


export default ChatMessage