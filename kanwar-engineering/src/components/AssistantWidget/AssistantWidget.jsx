import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, LoaderCircle, MessageCircle, Send, X } from 'lucide-react';
import './AssistantWidget.css';

const suggestedQuestions = [
  'What is arc-flash analysis, and why is it important?',
  'What are the main stages of substation engineering?',
  'What should a solar project consider before grid connection?',
  'Which engineering services does Tejas Power Engineering offer?',
];

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [serviceReady, setServiceReady] = useState(null);
  const [error, setError] = useState('');
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpenRef = useRef(false);
  const messagesEndRef = useRef(null);
  const messageIdRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return undefined;

    let active = true;
    fetch('/api/assistant')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active) setServiceReady(Boolean(data?.configured));
      })
      .catch(() => {
        if (active) setServiceReady(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending, error]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) triggerRef.current?.focus();
      wasOpenRef.current = false;
      return undefined;
    }

    wasOpenRef.current = true;
    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeWidget = () => setIsOpen(false);

  const sendQuestion = async (question) => {
    const content = question.trim();
    if (!content || isSending) return;

    const userMessage = { id: ++messageIdRef.current, role: 'user', content };
    const conversation = [...messages, userMessage].slice(-8);
    setMessages((current) => [...current, userMessage]);
    setDraft('');
    setError('');
    setIsSending(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversation.map(({ role, content: messageContent }) => ({
            role,
            content: messageContent,
          })),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!data) {
        throw new Error('The web search is temporarily unavailable. Please try again shortly.');
      }

      if (!response.ok) {
        if (data.error?.code === 'assistant_not_configured') {
          setServiceReady(false);
          throw new Error('Add OPENAI_API_KEY to the Vercel project environment variables to enable live answers.');
        }
        if (data.error?.code === 'search_rate_limited') {
          throw new Error('Search is temporarily at capacity. Please try again shortly.');
        }
        if (data.error?.code === 'search_timed_out') {
          throw new Error('The search took too long. Please try again.');
        }
        throw new Error('The web search is temporarily unavailable. Please try again shortly.');
      }

      const assistantMessage = {
        id: ++messageIdRef.current,
        role: 'assistant',
        content: data.answer,
        segments: data.segments,
        citations: data.citations ?? [],
      };
      setMessages((current) => [...current, assistantMessage]);
    } catch (requestError) {
      setError(requestError.message || 'Could not reach the web search service. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendQuestion(draft);
  };

  return (
    <div className="assistant-widget">
      <section
        id="engineering-assistant"
        className="assistant-widget__panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-widget-title"
        hidden={!isOpen}
      >
        <header className="assistant-widget__header">
          <div className="assistant-widget__identity">
            <span className="assistant-widget__avatar"><Bot size={19} /></span>
            <span>
              <strong id="assistant-widget-title">Tejas Engineering</strong>
              <small>Web research guide</small>
            </span>
          </div>
          <span className={`assistant-widget__status ${serviceReady ? 'assistant-widget__status--ready' : ''}`}>
            {serviceReady === null ? 'Connecting' : serviceReady ? 'Live web search' : 'Setup needed'}
          </span>
          <button
            ref={closeRef}
            className="assistant-widget__close"
            type="button"
            onClick={closeWidget}
            aria-label="Close engineering service guide"
          >
            <X size={18} />
          </button>
        </header>

        <div className="assistant-widget__body">
          <div className="assistant-widget__welcome">
            <span className="assistant-widget__welcome-icon"><MessageCircle size={16} /></span>
            <div>
              <p className="assistant-widget__eyebrow">Ask. Search. Understand.</p>
              <p className="assistant-widget__notice">
                Ask about engineering or current topics. Answers use web search and include source links.
              </p>
              {serviceReady === false && (
                <p className="assistant-widget__setup-note" role="status">
                  Live answers need an OpenAI API key configured in Vercel.
                </p>
              )}
            </div>
          </div>

          {messages.length === 0 && (
            <div className="assistant-widget__suggestions">
              <p className="assistant-widget__topics-heading">Try asking</p>
              <div className="assistant-widget__topic-list">
                {suggestedQuestions.map((question) => (
                  <button
                    className="assistant-widget__topic"
                    key={question}
                    type="button"
                    onClick={() => sendQuestion(question)}
                    disabled={isSending}
                  >
                    <span>{question}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="assistant-widget__messages" role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <article
                className={`assistant-widget__message assistant-widget__message--${message.role}`}
                key={message.id}
              >
                <p className="assistant-widget__message-label">
                  {message.role === 'user' ? 'You' : 'Tejas research guide'}
                </p>
                <div className="assistant-widget__answer">
                  {(message.segments ?? [{ text: message.content }]).map((segment, index) => (
                    segment.url ? (
                      <a
                        className="assistant-widget__inline-citation"
                        href={segment.url}
                        key={`${message.id}-${index}`}
                        rel="noopener noreferrer"
                        target="_blank"
                        title={segment.title || segment.url}
                      >
                        {segment.text || 'Source'}
                      </a>
                    ) : (
                      <span key={`${message.id}-${index}`}>{segment.text}</span>
                    )
                  ))}
                </div>
                {message.citations?.length > 0 && (
                  <div className="assistant-widget__sources">
                    <span>Sources</span>
                    {message.citations.map((citation) => (
                      <a
                        href={citation.url}
                        key={citation.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {citation.title || new URL(citation.url).hostname}
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
            {isSending && (
              <div className="assistant-widget__message assistant-widget__message--assistant" role="status">
                <p className="assistant-widget__message-label">Searching current sources</p>
                <div className="assistant-widget__typing" aria-label="Searching the web">
                  <span /><span /><span />
                  <LoaderCircle className="assistant-widget__search-icon" size={14} aria-hidden="true" />
                </div>
              </div>
            )}
            {error && <p className="assistant-widget__error" role="alert">{error}</p>}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <footer className="assistant-widget__footer">
          <form className="assistant-widget__composer" onSubmit={handleSubmit}>
            <input
              aria-label="Ask the web research guide"
              autoComplete="off"
              maxLength={1200}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask an engineering question..."
              value={draft}
            />
            <button
              aria-label="Send question"
              className="assistant-widget__send"
              disabled={!draft.trim() || isSending}
              type="submit"
            >
              {isSending
                ? <LoaderCircle className="assistant-widget__spinner" size={17} />
                : <Send size={16} />}
            </button>
          </form>
          <div className="assistant-widget__footer-note">
            <small>Questions are sent to OpenAI. Don&apos;t share confidential project details.</small>
            <Link to="/contact" onClick={closeWidget}>
              Talk to an engineer <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </footer>
      </section>

      <button
        ref={triggerRef}
        className={`assistant-widget__trigger ${isOpen ? 'assistant-widget__trigger--open' : ''}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="engineering-assistant"
        aria-label={isOpen ? 'Close engineering service guide' : 'Open engineering service guide'}
      >
        {isOpen ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{isOpen ? 'Close guide' : 'Engineering guide'}</span>
        {!isOpen && <span className="assistant-widget__trigger-dot" aria-hidden="true" />}
      </button>
    </div>
  );
}
