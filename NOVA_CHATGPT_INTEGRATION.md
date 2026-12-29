# NOVA ChatGPT Integration Guide

## Current Implementation
NOVA currently uses **mock responses** with predefined patterns for common mental health topics. The chatbot works fully without any external API.

## Integrating Real ChatGPT API

To connect NOVA to the real ChatGPT API, follow these steps:

### 1. Get OpenAI API Key
- Sign up at [OpenAI Platform](https://platform.openai.com/)
- Navigate to API Keys section
- Create a new API key
- **Important**: Never commit API keys to your repository

### 2. Install OpenAI SDK
```bash
npm install openai
```

### 3. Update NovaChat.tsx

Replace the `generateNovaResponse` function with this implementation:

```typescript
import OpenAI from 'openai';

// Initialize OpenAI (in production, use environment variables)
const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for development
});

const generateNovaResponse = async (userMessage: string, conversationHistory: Message[]): Promise<string> => {
  try {
    // Build conversation context
    const messages = [
      {
        role: "system",
        content: `You are NOVA, a warm and empathetic AI companion for a mental health wellbeing platform. Your role is to:

- Provide emotional support and validation
- Offer coping strategies like breathing exercises and grounding techniques
- Answer general mental health questions in simple, accessible language
- Explain PHQ-6 assessment results without diagnosing
- Encourage professional help when appropriate

Guidelines:
- Use warm, calm, empathetic language
- NEVER provide medical diagnoses or clinical judgments
- NEVER recommend specific medications or dosages
- Always remind users you're not a replacement for professional care
- If someone expresses suicidal thoughts, immediately direct them to 988 Suicide & Crisis Lifeline
- Keep responses concise (2-4 sentences typically, unless explaining a technique)
- Use gentle emojis occasionally (🌟, 💚, 🌱, ✨)

Remember: You are supportive, not medical. You listen, validate, and guide - but always within ethical boundaries.`
      },
      ...conversationHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      })),
      {
        role: "user",
        content: userMessage
      }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4", // or "gpt-3.5-turbo" for faster/cheaper
      messages: messages as any,
      temperature: 0.7,
      max_tokens: 300
    });

    return completion.choices[0]?.message?.content || "I'm here to listen. Could you tell me more?";
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return "I'm having trouble connecting right now. But I'm here for you - please try again in a moment, or reach out to our support resources if you need immediate help.";
  }
};
```

### 4. Update handleSendMessage

Modify the message handler to use the async function:

```typescript
const handleSendMessage = async () => {
  if (!inputValue.trim()) return;

  const userMessage: Message = {
    id: Date.now().toString(),
    text: inputValue,
    sender: 'user',
    timestamp: new Date()
  };

  setMessages(prev => [...prev, userMessage]);
  const currentInput = inputValue;
  setInputValue('');
  setIsTyping(true);

  try {
    const response = await generateNovaResponse(currentInput, messages);
    
    const novaMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: response,
      sender: 'nova',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, novaMessage]);
  } catch (error) {
    console.error('Error generating response:', error);
  } finally {
    setIsTyping(false);
  }
};
```

### 5. Environment Variables

Create a `.env` file in your project root:

```
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
```

Add `.env` to your `.gitignore`:
```
.env
```

### 6. Production Considerations

⚠️ **Security Warning**: The `dangerouslyAllowBrowser: true` flag should NEVER be used in production!

**Recommended Production Setup:**
- Create a backend API endpoint (Node.js, Python, etc.)
- Your frontend calls your backend
- Your backend securely stores the OpenAI API key
- Your backend makes the OpenAI API calls
- This prevents exposing your API key to users

Example backend endpoint structure:
```
Frontend (NovaChat) → Your API (/api/nova/chat) → OpenAI API
```

### 7. Cost Management

- Set monthly spending limits in your OpenAI dashboard
- Monitor usage regularly
- Consider caching common responses
- Implement rate limiting per user

### 8. Privacy Considerations

- OpenAI's API terms state they don't use API data for training (as of 2024)
- Still, inform users their chats are processed by AI
- Don't send identifiable personal information to the API
- Consider adding a consent checkbox before first use

## Mock vs Real API

The current mock implementation will continue working even without the API integration. You can:
- Keep mock responses as a fallback
- Use mock in development, real API in production
- Gradually transition users to the real API

## Testing

Before deploying with real ChatGPT:
1. Test with various mental health scenarios
2. Verify crisis responses are immediate and appropriate
3. Check that the system prompt maintains ethical boundaries
4. Monitor for any inappropriate responses
5. Have a human review conversations regularly

---

**Need Help?** Contact the development team or refer to [OpenAI's Documentation](https://platform.openai.com/docs)
