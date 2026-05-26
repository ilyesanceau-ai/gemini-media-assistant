import React, { useState, useRef, useEffect } from 'react';
import { FiPlus, FiSend, FiX, FiImage, FiVideo } from 'react-icons/fi';
import axios from 'axios';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview({
          data: reader.result,
          type: file.type,
          name: file.name
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim() && !selectedFile) return;

    setLoading(true);

    try {
      let response;
      const userMessage = {
        type: 'user',
        content: inputValue,
        file: filePreview ? { name: filePreview.name, type: filePreview.type } : null,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, userMessage]);

      if (selectedFile) {
        const mimeType = selectedFile.type;
        const isVideo = mimeType.startsWith('video');
        const isImage = mimeType.startsWith('image');

        if (isVideo) {
          response = await axios.post('/api/chat/video', {
            message: inputValue,
            videoBase64: filePreview.data.split(',')[1],
            videoMimeType: mimeType
          });
        } else if (isImage) {
          response = await axios.post('/api/chat/image', {
            message: inputValue,
            imageBase64: filePreview.data.split(',')[1],
            imageMimeType: mimeType
          });
        }
      } else {
        response = await axios.post('/api/chat/text', {
          message: inputValue
        });
      }

      if (response.data) {
        const aiMessage = {
          type: 'ai',
          content: response.data.response,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        type: 'error',
        content: error.response?.data?.error || 'Une erreur s\'est produite',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setInputValue('');
      setSelectedFile(null);
      setFilePreview(null);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <h1>Gemini Media Assistant</h1>
            {messages.length > 0 && (
              <button onClick={clearChat} className="btn-clear">
                Nouvelle conversation
              </button>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-state">
              <h2>Bienvenue! 👋</h2>
              <p>Posez vos questions, téléchargez des photos ou des vidéos pour les analyser.</p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`message message-${msg.type}`}>
                <div className="message-content">
                  {msg.file && (
                    <div className="file-info">
                      {msg.file.type.startsWith('image') ? (
                        <FiImage className="file-icon" />
                      ) : (
                        <FiVideo className="file-icon" />
                      )}
                      <span>{msg.file.name}</span>
                    </div>
                  )}
                  <p>{msg.content}</p>
                  <span className="message-time">{msg.timestamp}</span>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="input-area">
          {filePreview && (
            <div className="file-preview">
              <div className="preview-content">
                {filePreview.type.startsWith('image') ? (
                  <img src={filePreview.data} alt="preview" className="preview-image" />
                ) : (
                  <div className="preview-video">
                    <FiVideo className="video-icon" />
                    <p>{filePreview.name}</p>
                  </div>
                )}
              </div>
              <button
                onClick={() => {
                  setSelectedFile(null);
                  setFilePreview(null);
                }}
                className="btn-remove"
              >
                <FiX />
              </button>
            </div>
          )}

          <form onSubmit={handleSendMessage} className="input-form">
            <button
              type="button"
              className="btn-attach"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
            >
              <FiPlus />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*,video/*"
              style={{ display: 'none' }}
            />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Posez votre question..."
              className="input-field"
              disabled={loading}
            />
            <button type="submit" className="btn-send" disabled={loading}>
              {loading ? '...' : <FiSend />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
