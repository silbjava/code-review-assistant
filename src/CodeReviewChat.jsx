import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { fetchAIReview } from './geminiService';
import MarkdownContainer from './MarkdownContainer';


// --- ANIMAÇÕES E ESTILOS ---

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 1000px;
  margin: 0 auto;
  padding: 1rem;
  background-color: #0f172a;
  color: #f8fafc;
`;

const Header = styled.header`
  padding: 1rem 0;
  border-bottom: 1px solid #1e293b;
  margin-bottom: 1rem;
  h1 { color: #22d3ee; font-size: 1.5rem; font-weight: 800; }
  p  { color: #94a3b8; font-size: 0.875rem; }
`;

const ChatHistory = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-right: 0.5rem;

  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
`;

const MessageRow = styled.div`
  display: flex;
  justify-content: ${({ $isUser }) => ($isUser ? 'flex-end' : 'flex-start')};
  animation: ${fadeInUp} 0.25s ease both; 
`;

const MessageBubble = styled.div`
  max-width: 85%;
  padding: 1rem;
  border-radius: 0.75rem;
  font-size: 0.95rem;
  background-color: ${({ $isUser }) => ($isUser ? '#0891b2' : '#1e293b')};
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);

  /* h3   { color: #22d3ee; margin: 1rem 0 0.5rem; } */
  /* p    { margin-bottom: 0.75rem; line-height: 1.6; } */
  ul   { margin-left: 1.2rem; margin-bottom: 1rem; }
  /* code:not(pre code) {
    background: #0f172a;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    color: #f472b6;
  } */
`;

const InputArea = styled.div`
  margin-top: 1.5rem;
  background: #1e293b;
  padding: 1rem;
  border-radius: 0.75rem;

  textarea {
    width: 100%;
    background: #0f172a;
    border: 1px solid #334151;
    color: #e2e8f0;
    padding: 0.75rem;
    border-radius: 0.5rem;
    font-family: 'Fira Code', monospace;
    resize: none;
    box-sizing: border-box;
    &:focus { outline: 1px solid #22d3ee; }
  }
`;

const InputHint = styled.p`
  font-size: 0.75rem;
  color: #475569;
  margin: 0.4rem 0 0;
  text-align: right;
`;

const SendButton = styled.button`
  width: 100%;
  margin-top: 0.75rem;
  padding: 0.75rem;
  background: ${({ disabled }) => (disabled ? '#334155' : '#0891b2')};
  color: white;
  font-weight: bold;
  border-radius: 0.5rem;
  border: none;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  transition: background 0.2s;
  &:hover:not(:disabled) { background: #06b6d4; }
`;

const Loading = styled.div`
  color: #22d3ee;
  font-weight: bold;
  animation: ${pulse} 2s infinite;
  margin-top: 1rem;
`;

// --- COMPONENTE PRINCIPAL ---

const CodeReviewChat = () => {
  const [code, setCode] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'assistant',
      content:
        '### Olá!\nCole seu código React abaixo para uma análise de **Clean Code** e **Performance**.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef(null);

  // Auto-scroll sempre que o histórico ou loading mudar
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  // Objeto de components memoizado — evita re-render desnecessário do ReactMarkdown
  const markdownComponents = useMemo(
    () => ({
      code({ className, children, ...props }) {
        const match = /language-(\w+)/.exec(className || '');
        const isBlock = Boolean(match);

        return isBlock ? (
          <div style={{ borderRadius: '8px', overflow: 'hidden', margin: '1rem 0' }}>
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match[1]}
              PreTag="div"
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          </div>
        ) : (
          <code className={className} {...props}>
            {children}
          </code>
        );
      },
    }),
    []
  );

  const handleSend = useCallback(async () => {
    if (!code.trim() || isLoading) return;

    const userEntry = {
      role: 'user',
      content: '```javascript\n' + code + '\n```',
    };

    setChatHistory(prev => [...prev, userEntry]);
    setIsLoading(true);

    const codeToAnalyze = code;
    setCode('');

    try {
      const response = await fetchAIReview(codeToAnalyze);
      setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      // Tratamento de erro granular
      const isNetworkError =
        error instanceof TypeError || error?.message?.toLowerCase().includes('network');

      const errorMessage = isNetworkError
        ? '**Erro de rede:** Verifique sua conexão e tente novamente.'
        : `**Erro:** ${error?.message || 'Não foi possível conectar à IA. Tente novamente.'}`;

      setChatHistory(prev => [...prev, { role: 'assistant', content: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  }, [code, isLoading]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <MainContainer>
      <Header>
        <h1>React Code Review AI</h1>
        <p>Assistente técnico especializado em ecossistema React & Vite.</p>
      </Header>

      <ChatHistory role="log" aria-label="Histórico de mensagens" aria-live="polite">
        {chatHistory.map((msg, index) => (
          <MessageRow key={index} $isUser={msg.role === 'user'}>
            <MessageBubble $isUser={msg.role === 'user'}>
              <MarkdownContainer components={markdownComponents}>
                {msg.content}
              </MarkdownContainer>
            </MessageBubble>
          </MessageRow>
        ))}

        {isLoading && (
          <Loading role="status" aria-live="polite">
            🤖 Analisando padrões de código...
          </Loading>
        )}

        {/* Âncora para auto-scroll */}
        <div ref={chatEndRef} />
      </ChatHistory>

      <InputArea>
        <textarea
          rows={5}
          placeholder="Cole seu código aqui..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          aria-label="Campo de entrada de código"
          aria-describedby="input-hint"
        />
        <InputHint id="input-hint">Pressione Ctrl + Enter para enviar</InputHint>

        <SendButton
          onClick={handleSend}
          disabled={isLoading || !code.trim()}
          aria-label="Enviar código para análise"
        >
          {isLoading ? 'Aguarde...' : 'Analisar Componente'}
        </SendButton>
      </InputArea>
    </MainContainer>
  );
};

export default CodeReviewChat;