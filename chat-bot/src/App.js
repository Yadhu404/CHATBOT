import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const[message, setChatContent] = useState("");
  const[chat, setChat] = useState([]);
  const[load, showLoad] = useState('none');


  const sendMessage = async (e) => 
    {
      e.preventDefault();
      let msg = message;
      
      if(msg != "")
        {
          ShowHideLoad(true);
          setChat((prev) => [...prev, { text: msg }]);
          setChatContent("");
          const response = await fetch("http://localhost:5000/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: msg }),
        });

        const data = await response.json();
        ShowHideLoad(false);
        setChat((prev) => [...prev, { text: data.reply }]);
      
        console.log(data.reply);
      }
    }

    const ShowHideLoad  = (show) => 
    {
      if(show)
      {
        showLoad('block');
      }
      else
      {
        showLoad('none');
      }
    }

  return (
    <div className="App">
      <div className='container'>
        <div className='header'>
          <p>CHATBOT</p>
        </div>

        <div className='chatspace'>
          {chat.map((ch, i) => (
            <div key={i}>
              <pre>{ch.text}</pre>
            </div>
          ))}
          <div className='load' style={{display: `${load}`, color: 'gray', fontSize: 'small'}}>
            <p>...</p>
          </div>
        </div>

        <form onSubmit={sendMessage}>
          <input type='text' id='chatmsg' value={message} placeholder='Type here...' autoComplete="off" onChange={(e) => {setChatContent(e.target.value)}}/>
          <input type='submit' value='➤'/>
        </form>
      </div>
    </div>
  );
}

export default App;
