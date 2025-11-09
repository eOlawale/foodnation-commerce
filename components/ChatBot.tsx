
import React, { useState, useRef, useEffect } from 'react';
import { MOCK_CONVERSATIONS } from '../constants';
import type { Conversation, ChatMessage } from '../types';
import { generateChatResponse } from '../services/geminiService';
import Button from './ui/Button';

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.sender === 'user';
    const isAdmin = message.sender === 'agent';
    const bubbleClass = isUser ? 'bg-green-100 self-end' : isAdmin ? 'bg-blue-100 self-end' : 'bg-white self-start';
    const alignClass = isUser || isAdmin ? 'self-end' : 'self-start';

    return (
        <div className={`flex flex-col ${alignClass} max-w-xs md:max-w-md`}>
            <div className={`rounded-lg px-4 py-2 shadow-sm ${bubbleClass}`}>
                <p className="text-sm text-gray-800">{message.text}</p>
            </div>
            <span className="text-xs text-gray-400 mt-1 px-1">{message.timestamp}</span>
        </div>
    );
};

const ChatBot: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
    const [activeConversationId, setActiveConversationId] = useState<number | null>(conversations.length > 0 ? conversations[0].id : null);
    const [newMessage, setNewMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const activeConversation = conversations.find(c => c.id === activeConversationId);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeConversation?.messages]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !activeConversation) return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            sender: 'user',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        // FIX: Capture previous messages for history before updating state.
        const chatHistory = activeConversation.messages.map(message => ({
            role: message.sender === 'user' ? 'user' : 'model' as const,
            parts: [{ text: message.text }]
        }));

        const updatedMessagesWithUser = [...activeConversation.messages, userMessage];
        // FIX: Update lastMessage for better UX in conversations list.
        updateConversation(activeConversation.id, { messages: updatedMessagesWithUser, lastMessage: userMessage.text });
        
        const currentMessage = newMessage;
        setNewMessage('');
        setIsLoading(true);

        // FIX: Pass the actual conversation history to the Gemini API.
        const geminiResponseText = await generateChatResponse(currentMessage, chatHistory);
        
        const botMessage: ChatMessage = {
            id: Date.now() + 1,
            sender: 'bot',
            text: geminiResponseText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        
        // FIX: Use the correct, updated list of messages for the final state update.
        const finalMessages = [...updatedMessagesWithUser, botMessage];
        updateConversation(activeConversation.id, { messages: finalMessages, lastMessage: botMessage.text });
        setIsLoading(false);
    };
    
    const handleAdminSendMessage = () => {
        if (!newMessage.trim() || !activeConversation) return;

        const agentMessage: ChatMessage = {
            id: Date.now(),
            sender: 'agent',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        updateConversation(activeConversation.id, { messages: [...activeConversation.messages, agentMessage], lastMessage: agentMessage.text });
        setNewMessage('');
    };

    const updateConversation = (id: number, updates: Partial<Conversation>) => {
        setConversations(prev =>
            prev.map(c => (c.id === id ? { ...c, ...updates } : c))
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] bg-white rounded-xl shadow-lg">
             <h1 className="text-2xl font-bold text-dark p-4 border-b">WhatsApp Chat</h1>
            <div className="flex flex-1 overflow-hidden">
                {/* Conversation List */}
                <div className="w-1/3 border-r overflow-y-auto">
                    {conversations.map(convo => (
                        <div
                            key={convo.id}
                            onClick={() => setActiveConversationId(convo.id)}
                            className={`p-4 cursor-pointer border-l-4 ${activeConversationId === convo.id ? 'border-primary bg-gray-100' : 'border-transparent hover:bg-gray-50'}`}
                        >
                            <p className="font-semibold text-dark">{convo.customerName}</p>
                            <p className="text-sm text-gray-500 truncate">{convo.lastMessage}</p>
                            <p className="text-xs text-gray-400 text-right">{convo.timestamp}</p>
                        </div>
                    ))}
                </div>

                {/* Chat Window */}
                <div className="w-2/3 flex flex-col">
                    {activeConversation ? (
                        <>
                            <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-gray-100">
                                {activeConversation.messages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
                                {isLoading && <div className="text-sm text-gray-500">Bot is typing...</div>}
                                <div ref={chatEndRef} />
                            </div>
                            <div className="p-4 border-t bg-white">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                                        placeholder="Type your message..."
                                        className="flex-1 p-2 border rounded-lg focus:ring-primary focus:border-primary"
                                        disabled={isLoading}
                                    />
                                    <Button onClick={handleSendMessage} disabled={isLoading}>
                                        {isLoading ? '...' : 'Send'}
                                    </Button>
                                    <Button onClick={handleAdminSendMessage} disabled={isLoading} variant="secondary" className="text-dark">
                                        Send as Agent
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            Select a conversation to start chatting.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatBot;
