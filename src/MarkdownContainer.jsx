import styled from 'styled-components';
import ReactMarkdown from 'react-markdown';

//Estiliza uma div wrapper, não o ReactMarkdown diretamente
const StyledWrapper = styled.div`
  line-height: 1.6;
  font-family: 'Inter', sans-serif;
  color: #e2e8f0;

  h1, h2, h3 {
    color: #22d3ee;
    margin-top: 1.5rem;
    margin-bottom: 1rem;
    font-weight: 700;
  }
  h2 { border-bottom: 1px solid #334155; padding-bottom: 0.5rem; }

  p { margin-bottom: 1rem; }

  ul, ol {
    margin-left: 1.5rem;
    margin-bottom: 1rem;
    list-style-type: disc;
  }
  li { margin-bottom: 0.5rem; }

  a {
    color: #38bdf8;
    text-decoration: underline;
    &:hover { color: #7dd3fc; }
  }

  blockquote {
    border-left: 4px solid #22d3ee;
    padding-left: 1rem;
    color: #94a3b8;
    font-style: italic;
    margin: 1rem 0;
  }

  code:not(pre > code) {
    background-color: #1e293b;
    color: #f472b6;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: 'Fira Code', monospace;
    font-size: 0.9em;
  }
`;

// ✅ Componente wrapper que passa todas as props corretamente pro ReactMarkdown
const MarkdownContainer = ({ children, components, ...props }) => (
  <StyledWrapper>
    <ReactMarkdown components={components} {...props}>
      {children}
    </ReactMarkdown>
  </StyledWrapper>
);

export default MarkdownContainer;