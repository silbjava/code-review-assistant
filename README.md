# 🤖 React Code Review AI

Um assistente virtual inteligente focado na análise técnica, *Clean Code* e otimização de performance de componentes React, alimentado por Inteligência Artificial Generativa.

Este projeto foi desenvolvido como uma Single Page Application (SPA) para atuar como um "desenvolvedor sênior" automatizado, auxiliando na identificação de gargalos de renderização, uso incorreto de Hooks e melhorias arquiteturais.

## ✨ Principais Funcionalidades

* **Code Review Especializado:** Engenharia de prompt configurada para focar estritamente no ecossistema React (Vite, dependências de useEffect, memoização, etc.).
* **Interface Rica para Desenvolvedores:** Conversão nativa das respostas da IA (Markdown) em componentes visuais, incluindo blocos de código com *Syntax Highlighting* idêntico ao VS Code.
* **UX Otimizada:** Fluxo de chat contínuo com *auto-scroll*, tratamento granular de erros de rede e suporte a atalhos de produtividade (`Ctrl + Enter` para envio).
* **Processamento Assíncrono:** Integração fluida e não bloqueante com a API do Google Gemini, mantendo a interface responsiva durante a análise.

## 🛠️ Stack Tecnológica

* **Core:** React 18 + Vite
* **Estilização e Arquitetura CSS:** `styled-components` (CSS-in-JS)
* **Renderização de IA:** `react-markdown` & `react-syntax-highlighter`
* **Inteligência Artificial:** Google Gemini 2.5 Flash API

## 🚀 Como Executar Localmente

### Pré-requisitos
* Node.js instalado (recomendado v18+)
* Uma chave de API ativa do [Google AI Studio](https://aistudio.google.com/)

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
   cd nome-do-repositorio

2. **Instale as dependências:**
    ```bash
    npm install

3. **Configure as variáveis de ambiente:**
    Crie um arquivo .env na raiz do projeto e insira sua chave da API:
    VITE_GEMINI_KEY=sua_chave_da_api_aqui

4. **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev 
