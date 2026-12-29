# NOVA AI Chatbot - Feature Documentation

## Overview
NOVA is an empathetic AI companion integrated into the mental wellness platform. Represented by a friendly panda icon, NOVA provides 24/7 emotional support and guidance while maintaining ethical boundaries.

## Key Features

### 1. **Always Accessible**
- Fixed floating button in bottom-right corner
- Available on ALL pages (landing, assessments, dashboard, login)
- Works for both logged-in and non-logged-in users
- Subtle bounce animation to attract attention

### 2. **Friendly Design**
- Cute panda mascot icon
- Calm teal/emerald color scheme matching the site
- Smooth animations and transitions
- Notification badge to indicate availability
- Hover tooltip: "Chat with NOVA 💚"

### 3. **Chat Interface**
- Clean, minimal chat window (380px × 600px)
- Collapsible - can minimize or close
- User messages: teal bubbles on right
- NOVA messages: white bubbles on left with border
- Typing indicator with animated dots
- Timestamps on all messages
- Auto-scroll to latest message

### 4. **Quick Action Buttons**
Displayed when chat first opens:
- "I'm feeling anxious"
- "Breathing exercise"
- "Feeling overwhelmed"
- "About PHQ-6"

One-tap access to common topics!

### 5. **Intelligent Responses**
NOVA recognizes and responds to:

**Crisis Situations:**
- Suicidal thoughts → Immediate 988 referral
- Self-harm mentions → Crisis resources

**Emotional States:**
- Anxiety/panic → Grounding techniques (5-4-3-2-1)
- Sadness/depression → Validation + self-care prompts
- Stress/overwhelm → Task breakdown strategies

**Practical Support:**
- Sleep issues → Sleep hygiene tips
- Breathing exercises → Guided techniques (4-4-4, 4-7-8)
- PHQ-6 questions → Score explanation (non-diagnostic)
- Professional help → Referral guidance

**General:**
- Warm greetings and positive reinforcement
- Default supportive responses

### 6. **Ethical Safeguards**

**NOVA Always:**
✅ Uses warm, empathetic language
✅ Validates user feelings
✅ Offers coping strategies
✅ Reminds users it's not a medical professional
✅ Encourages professional help when appropriate

**NOVA Never:**
❌ Provides medical diagnoses
❌ Recommends medications or dosages
❌ Makes clinical judgments
❌ Replaces professional mental health care

**Disclaimers:**
- Header: "NOVA provides supportive guidance, not professional medical advice"
- Footer: "NOVA is here to support, not replace professional care"
- Urgent situations immediately directed to crisis resources

### 7. **Privacy Focused**
- Conversations not saved to database (current implementation)
- No personally identifiable information required
- Messages clear when chat closes
- Respects user anonymity

## User Experience Flow

### First-Time User:
1. Sees bouncing panda icon in corner
2. Clicks to open chat
3. Greeted by NOVA with welcome message
4. Sees quick action buttons for common topics
5. Can type freely or use quick actions
6. Receives supportive, context-aware responses

### Returning User:
1. Chat available consistently across all pages
2. Fresh conversation each session
3. No login required to use NOVA
4. Seamless experience whether authenticated or not

## Technical Implementation

### Current Status: **Mock AI**
- Pattern-based keyword detection
- Predefined responses for mental health topics
- Simulated "thinking" delay (1-2 seconds)
- Fully functional without external API

### Future Enhancement: **Real ChatGPT**
- See `/NOVA_CHATGPT_INTEGRATION.md` for setup guide
- OpenAI GPT-4 or GPT-3.5-turbo integration
- System prompt ensures ethical, supportive responses
- Maintains conversation context across messages

## Design Specifications

### Colors:
- Primary: Teal (#14b8a6) / Emerald (#10b981)
- Background: White with subtle slate borders
- User messages: Teal background, white text
- NOVA messages: White background, slate text

### Dimensions:
- Floating button: 64px × 64px
- Chat window: 380px width × 600px height
- Responsive on mobile (adapts to screen width)

### Animations:
- Bounce-subtle: 3s infinite gentle bounce
- Ping effect: Pulsing teal circle
- Typing dots: Staggered bounce (0ms, 150ms, 300ms delay)
- Hover scale: 1.1x on button hover

### Typography:
- Font size: 14px (text-sm) for messages
- 12px (text-xs) for timestamps and disclaimers
- Sans-serif system font

## Accessibility

- ARIA labels on buttons
- Keyboard navigation (Enter to send)
- Focus management (auto-focus input on open)
- Screen reader friendly structure
- High contrast text

## Mobile Responsiveness

- Chat window: `max-w-[calc(100vw-3rem)]`
- Chat height: `max-h-[calc(100vh-8rem)]`
- Touch-friendly button sizes
- Responsive layout adapts to small screens

## Future Enhancements

### Potential Features:
1. **Conversation History** - Save chats for logged-in users
2. **Voice Input** - Speech-to-text for accessibility
3. **Multi-language** - Support for non-English speakers
4. **Resource Links** - Direct links to breathing exercises, articles
5. **Mood Check-in** - Quick emoji-based mood tracker in chat
6. **Scheduled Check-ins** - Optional reminders to talk with NOVA
7. **Export Transcript** - Download chat for personal records

### API Integrations:
- OpenAI ChatGPT (see integration guide)
- Crisis Text Line API for real-time support
- Sentiment analysis for better context understanding

## Testing Scenarios

### Test these flows:
1. ✅ Click panda icon → Chat opens
2. ✅ Type "I'm anxious" → Get grounding technique
3. ✅ Type "breathing" → Get breathing exercise guide
4. ✅ Type about suicide → Get immediate 988 referral
5. ✅ Use quick action buttons → Appropriate response
6. ✅ Close chat → Chat minimizes to icon
7. ✅ Navigate to different pages → NOVA always available
8. ✅ Send message → See typing indicator → Get response

## Support & Resources

- Integration Guide: `/NOVA_CHATGPT_INTEGRATION.md`
- Component: `/src/app/components/NovaChat.tsx`
- Icon Asset: `figma:asset/bc3c91c16d9aaf00b87ce6402afa7429162847e1.png`

---

**NOVA is more than a chatbot - it's a compassionate companion on the user's mental wellness journey.** 🐼💚
