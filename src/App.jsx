import { useState } from "react";
import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";

function App() {
const [chatMessagesData, setChatMessagesData] = useState([]);

  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };

  return (
    <div style={styles.main}>
      <h1 style={styles.title}>Chat bot!</h1>
      <div className="app-conteiner">
        <ChatInput 
          chatMessagesData={chatMessagesData}
          setChatMessagesData={setChatMessagesData}
        />
        <ChatMessages
          chatMessagesData={chatMessagesData}
          setChatMessagesData={setChatMessagesData}
        />
      </div>
    </div>
  )
}

export default App
