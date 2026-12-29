import { useState } from 'react';
import { useApp } from '@/app/contexts/AppContext';
import { ArrowLeft, Heart, Book, Users, Phone, X } from 'lucide-react';

const resources = [
  {
    category: 'Understanding Mental Wellness',
    icon: Heart,
    color: 'rose',
    articles: [
      {
        title: 'What is Mental Wellness?',
        description: 'Understanding the basics of emotional and mental health',
        tags: ['Basics', 'Education'],
        content: `Mental wellness is the state of your psychological and emotional wellbeing. It affects how you think, feel, and act in everyday life. It also determines how you handle stress, relate to others, and make choices.

Mental wellness doesn't mean the absence of mental illness. You can experience periods of poor mental health without having a diagnosed condition — and conversely, someone with a mental health diagnosis can still experience periods of good mental wellness.

**Key pillars of mental wellness:**
• Emotional regulation — the ability to understand and manage your emotions
• Resilience — bouncing back from setbacks and difficult experiences
• Social connection — having meaningful relationships and a sense of belonging
• Purpose — feeling that your life has meaning and direction
• Self-awareness — understanding your thoughts, feelings, and behaviors

**Why it matters:**
Good mental wellness helps you enjoy life, cope with stress, work productively, and contribute to your community. It's just as important as physical health — in fact, the two are deeply connected.

**Small steps you can take today:**
Get enough sleep (7–9 hours), move your body, spend time with people who support you, limit news and social media if it causes distress, and reach out for professional help when you need it.`
      },
      {
        title: 'Recognizing Your Emotions',
        description: 'Learning to identify and name what you\'re feeling',
        tags: ['Self-awareness', 'Emotions'],
        content: `Emotions are signals — they carry important information about your inner world and your relationship to what's happening around you. Learning to name what you feel is one of the most powerful tools for mental wellness.

**Why naming emotions matters:**
Research shows that simply labeling an emotion ("I feel anxious") can reduce its intensity. This is sometimes called "name it to tame it." When you can identify and express your emotions, you're better able to process them and respond thoughtfully rather than react impulsively.

**Common emotions and what they might signal:**
• Anxiety — your mind perceiving a threat, real or imagined
• Sadness — experiencing loss or disappointment
• Anger — a boundary being crossed or an unmet need
• Joy — alignment with what you value
• Shame — fear of being seen as inadequate
• Loneliness — need for connection

**How to build emotional awareness:**
1. Check in with yourself several times a day — "What am I feeling right now?"
2. Use an emotion wheel to expand your vocabulary beyond "fine" or "bad"
3. Notice where you feel emotions in your body (tight chest, heavy shoulders, knot in stomach)
4. Write in a journal — putting feelings into words helps clarify them
5. Be compassionate with yourself — all emotions are valid, even uncomfortable ones`
      },
      {
        title: 'The Mind-Body Connection',
        description: 'How physical health impacts mental wellbeing',
        tags: ['Holistic', 'Wellness'],
        content: `Your mind and body are not separate — they are deeply interconnected. What happens in your body affects your mental state, and what happens in your mind affects your physical health.

**How the body affects the mind:**
• Sleep deprivation increases anxiety, irritability, and difficulty concentrating
• Exercise releases endorphins and serotonin, improving mood
• Gut health is linked to mental health — the gut-brain axis is a real and active communication pathway
• Chronic pain and illness often contribute to depression and anxiety
• Dehydration can cause brain fog, low mood, and difficulty focusing

**How the mind affects the body:**
• Chronic stress elevates cortisol, which can cause inflammation, digestive issues, and a weakened immune system
• Anxiety can cause physical symptoms like a racing heart, muscle tension, and nausea
• Positive emotions have been linked to better immune function and faster recovery from illness

**Simple ways to support both mind and body:**
• Move gently every day — even a 10-minute walk makes a difference
• Prioritize sleep as a non-negotiable part of your routine
• Eat regular, balanced meals
• Spend time in nature
• Practice deep breathing, which directly calms the nervous system`
      }
    ]
  },
  {
    category: 'Self-Care Practices',
    icon: Book,
    color: 'purple',
    articles: [
      {
        title: 'Building a Daily Routine',
        description: 'Creating structure that supports your wellbeing',
        tags: ['Routine', 'Habits'],
        content: `A consistent daily routine provides structure, reduces decision fatigue, and creates a sense of safety and control — all of which are important for mental wellness.

**Why routine matters:**
When your days feel chaotic or unpredictable, your nervous system stays in a low-level state of alert. Routine signals to your brain that things are okay, which reduces baseline anxiety.

**Building a morning routine:**
• Wake up at a consistent time (even on weekends)
• Avoid screens for the first 30 minutes
• Drink water before coffee
• Include movement — even a short stretch or walk
• Set one intention for the day

**Building an evening routine:**
• Start winding down 60–90 minutes before bed
• Dim lights and reduce screen brightness
• Do something calming — reading, journaling, a warm shower
• Reflect briefly on something positive from the day
• Keep a consistent bedtime

**Tips for sticking to routines:**
Start small. Pick one or two habits to anchor your day, not ten. Attach new habits to existing ones (e.g., journal after your morning coffee). Be kind to yourself when you miss a day — that's normal and expected. What matters is returning, not perfection.`
      },
      {
        title: 'Sleep and Mental Health',
        description: 'The importance of quality rest',
        tags: ['Sleep', 'Recovery'],
        content: `Sleep is one of the most powerful tools you have for mental health. During sleep, your brain consolidates memories, processes emotions, clears out waste products, and restores itself.

**How poor sleep affects mental health:**
• Increases anxiety and irritability
• Reduces ability to regulate emotions
• Impairs concentration and decision-making
• Increases risk of depression with chronic deprivation
• Heightens the emotional response to stressors

**How much sleep do you need?**
Most adults need 7–9 hours. Teenagers need 8–10 hours. The idea that you can function well on 5–6 hours is largely a myth — most people simply adapt to feeling worse.

**Sleep hygiene tips:**
• Keep a consistent sleep and wake time every day
• Make your bedroom cool, dark, and quiet
• Avoid caffeine after 2pm
• Limit alcohol — it disrupts deep sleep even if it helps you fall asleep
• Avoid screens 30–60 minutes before bed (blue light suppresses melatonin)
• If you can't sleep, get up and do something calm rather than lying awake worrying

**When sleep problems are serious:**
If you consistently struggle to fall asleep or stay asleep for more than a few weeks, speak with a doctor. Insomnia is treatable, and Cognitive Behavioural Therapy for Insomnia (CBT-I) is highly effective.`
      },
      {
        title: 'Mindful Movement',
        description: 'Gentle exercises for mind and body',
        tags: ['Exercise', 'Mindfulness'],
        content: `Exercise is one of the most evidence-based treatments for anxiety and depression — and it doesn't have to be intense or athletic to be effective. Mindful movement means moving your body with awareness and intention.

**How movement helps mental health:**
• Releases endorphins, serotonin, and dopamine
• Reduces cortisol (the stress hormone)
• Improves sleep quality
• Builds a sense of accomplishment and self-efficacy
• Provides a break from ruminating thoughts

**Mindful movement options:**
• Walking — especially in nature — is one of the most accessible and effective forms. Even 20–30 minutes daily makes a measurable difference
• Yoga combines movement, breathing, and mindfulness — particularly helpful for anxiety
• Stretching and gentle movement helps release physical tension stored in the body
• Dancing is joyful and can shift mood quickly
• Swimming has a meditative quality many find calming

**How to get started:**
You don't need a gym or equipment. Start with 10 minutes a day of any movement you enjoy. The goal is consistency, not intensity. Notice how your body and mood feel before and after — this builds the motivation to continue.

**Mindfulness during movement:**
Try to stay present during movement rather than distracted by a podcast or phone. Notice your breath, the sensation of your feet on the ground, the movement of your arms. This transforms exercise into a form of meditation.`
      },
      {
        title: 'Nutrition for Mood',
        description: 'How what we eat affects how we feel',
        tags: ['Nutrition', 'Wellness'],
        content: `What you eat directly impacts your brain chemistry, energy levels, and mood. The gut-brain axis means your digestive system and brain are in constant communication.

**Foods that support mental wellness:**
• Omega-3 fatty acids (found in fatty fish, walnuts, flaxseed) — linked to lower rates of depression and anxiety
• Fermented foods (yoghurt, kefir, kimchi) — support gut health and the microbiome
• Leafy greens and colourful vegetables — rich in folate, which supports serotonin production
• Whole grains — provide stable blood sugar, avoiding mood crashes
• Protein — necessary for neurotransmitter production

**Foods to limit:**
• Ultra-processed foods — associated with higher rates of depression
• Excess sugar — causes blood sugar spikes and crashes, which affect mood
• Excess caffeine — can worsen anxiety and disrupt sleep
• Alcohol — a depressant that disrupts sleep architecture

**Practical tips:**
• Eat regular meals to keep blood sugar stable — skipping meals can cause irritability and low mood
• Stay hydrated — even mild dehydration affects concentration and mood
• Notice how you feel after different foods
• Aim for a varied diet with plenty of whole foods, but avoid rigid rules — stress about eating perfectly is itself harmful

Remember: nutrition is one piece of the puzzle. It works best alongside sleep, movement, connection, and professional support when needed.`
      }
    ]
  },
  {
    category: 'Coping Strategies',
    icon: Users,
    color: 'teal',
    articles: [
      {
        title: 'Grounding Techniques',
        description: '5-4-3-2-1 and other anchoring practices',
        tags: ['Anxiety', 'Tools'],
        content: `Grounding techniques help you return to the present moment when you're feeling overwhelmed, dissociated, or caught in anxious thoughts. They work by anchoring your attention to your senses and your immediate surroundings.

**The 5-4-3-2-1 technique:**
This is one of the most widely used grounding exercises. Work through each of your senses:
• 5 things you can SEE — look around and name them
• 4 things you can physically FEEL — your feet on the floor, your clothes on your skin
• 3 things you can HEAR — near or far sounds
• 2 things you can SMELL — or two smells you like
• 1 thing you can TASTE

Take your time with each step. This pulls your focus out of your head and into your body and environment.

**Other grounding techniques:**
• Cold water — hold ice or splash cold water on your face. The physical sensation immediately activates the parasympathetic nervous system
• Box breathing — inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat 4 times
• Body scan — slowly bring attention to each part of your body from feet to head
• Name categories — list as many types of dogs, countries, or fruits as you can
• Hold a meaningful object — a smooth stone, a piece of jewellery — and focus on its texture and weight

**When to use grounding:**
Use these techniques when you notice anxiety rising, during panic attacks, when overwhelmed with difficult emotions, or when feeling disconnected from reality. Practice them when calm so they're familiar when you need them.`
      },
      {
        title: 'Managing Stress',
        description: 'Practical approaches to overwhelming moments',
        tags: ['Stress', 'Coping'],
        content: `Stress is a normal part of life — it's your body's response to demands and challenges. But chronic or overwhelming stress takes a toll on both mental and physical health. Learning to manage stress effectively is a key life skill.

**Understanding your stress response:**
When you perceive a threat (whether a looming deadline or a difficult conversation), your body releases adrenaline and cortisol, preparing you to fight or flee. This is helpful in genuine emergencies, but unhelpful when triggered by emails or social situations.

**Immediate stress relief:**
• Deep breathing — slow, diaphragmatic breathing directly counteracts the stress response
• Physical movement — even a short walk can metabolise stress hormones
• Progressive muscle relaxation — tense and release muscle groups from feet to face
• Talk to someone — verbalising stress reduces its intensity

**Longer-term stress management:**
• Identify your stressors — keep a stress journal to notice patterns
• Address what you can control, and practise acceptance of what you can't
• Set boundaries — learn to say no to commitments that overextend you
• Build recovery time into your schedule — rest is not laziness
• Develop a support network — isolation amplifies stress

**Warning signs stress is becoming unmanageable:**
Constant irritability, difficulty sleeping, physical symptoms (headaches, digestive issues), difficulty concentrating, feeling hopeless, or withdrawing from others. These are signals to seek support.`
      },
      {
        title: 'Setting Boundaries',
        description: 'Protecting your energy and wellbeing',
        tags: ['Boundaries', 'Self-care'],
        content: `Boundaries are the limits you set in relationships and situations to protect your wellbeing, values, and energy. They are not selfish — they are essential for healthy relationships and sustainable mental health.

**What boundaries look like:**
• Saying no to requests that overextend you
• Letting someone know when their behaviour affects you
• Limiting time with people who drain you
• Protecting time for rest and self-care
• Setting limits on how much you share about yourself

**Why boundaries can be hard:**
Many people fear that setting boundaries will make others angry, result in rejection, or mean they are being unkind. But boundaries actually create healthier relationships — they're built on honesty rather than resentment.

**How to set a boundary:**
1. Identify what you need — "I need more rest time on weekends"
2. Communicate it clearly and calmly — "I won't be available Sunday mornings"
3. Be consistent — boundaries only work if you uphold them
4. Manage discomfort — it's normal for this to feel awkward at first

**Phrases that can help:**
• "That doesn't work for me, but I can..."
• "I'm not able to take that on right now"
• "I need some time to myself this evening"
• "I'd like to talk about this another time when I'm not feeling overwhelmed"

Healthy boundaries protect your mental health and model self-respect in your relationships.`
      },
      {
        title: 'When to Seek Help',
        description: 'Recognizing when professional support is needed',
        tags: ['Support', 'Professional Help'],
        content: `Knowing when to seek professional help is a sign of self-awareness and strength — not weakness. Mental health professionals are trained to help with challenges that feel too big to manage alone.

**Signs it may be time to seek support:**
• Your symptoms have persisted for two weeks or more
• Your daily functioning is affected — work, relationships, self-care
• You're using alcohol, substances, or other behaviours to cope
• You're having thoughts of self-harm or suicide
• You've tried self-help strategies and haven't felt improvement
• Someone who knows you has expressed concern

**Types of professional support:**
• GP / primary care doctor — a good first step. Can assess, refer, and if appropriate, prescribe
• Psychologist or therapist — provides talking therapies like CBT, DBT, or psychodynamic therapy
• Psychiatrist — specialises in mental health and can prescribe medication
• Counsellor — provides supportive listening and guidance for life challenges
• Crisis services — for immediate support in a mental health emergency

**Common talking therapies:**
• CBT (Cognitive Behavioural Therapy) — examines the link between thoughts, feelings, and behaviours
• DBT (Dialectical Behaviour Therapy) — particularly helpful for emotional regulation
• ACT (Acceptance and Commitment Therapy) — focuses on values-based living
• EMDR — often used for trauma

**Remember:**
Seeking help early leads to better outcomes. You don't need to be in crisis to deserve support. Reaching out is one of the bravest things you can do.`
      }
    ]
  }
];

const emergencyContacts = [
  {
    name: 'National Stress Helpline',
    number: '8376804102',
    description: '24/7 free and confidential support',
    availability: 'Available 24/7'
  },
  {
    name: 'Vandrevala Foundation',
    number: 'https://www.vandrevalafoundation.com/',
    description: 'Chat based online support',
    availability: 'Available 24/7'
  }
];

const colorMap: Record<string, { bg: string; text: string; border: string; tag: string }> = {
  rose: { bg: 'bg-rose-100', text: 'text-rose-600', border: 'border-rose-200 hover:border-rose-300', tag: 'bg-rose-50 text-rose-700' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200 hover:border-purple-300', tag: 'bg-purple-50 text-purple-700' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-600', border: 'border-teal-200 hover:border-teal-300', tag: 'bg-teal-50 text-teal-700' },
};

interface Article {
  title: string;
  description: string;
  tags: string[];
  content: string;
}

function ArticleModal({ article, color, onClose }: { article: Article; color: string; onClose: () => void }) {
  const colors = colorMap[color];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col">
        <div className="flex items-start justify-between p-6 border-b border-slate-100">
          <div className="flex-1 pr-4">
            <h2 className="text-2xl text-slate-800 mb-2">{article.title}</h2>
            <div className="flex gap-2 flex-wrap">
              {article.tags.map((tag, i) => (
                <span key={i} className={`text-xs px-2 py-1 rounded ${colors.tag}`}>{tag}</span>
              ))}
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="overflow-y-auto p-6">
          {article.content.split('\n\n').map((paragraph, i) => {
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              return <h3 key={i} className="text-lg text-slate-800 mt-4 mb-2">{paragraph.replace(/\*\*/g, '')}</h3>;
            }
            if (paragraph.includes('\n•')) {
              const [intro, ...items] = paragraph.split('\n•');
              return (
                <div key={i} className="mb-4">
                  {intro && <p className="text-slate-700 mb-2">{intro.replace(/\*\*/g, '')}</p>}
                  <ul className="space-y-1">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-slate-600 text-sm">
                        <span className={`${colors.text} mt-1 flex-shrink-0`}>•</span>
                        <span>{item.trim().replace(/\*\*/g, '')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            // Handle numbered lists
            if (paragraph.match(/^\d\./m)) {
              const lines = paragraph.split('\n');
              return (
                <div key={i} className="mb-4">
                  {lines.map((line, j) => {
                    if (line.match(/^\d\./)) {
                      return (
                        <div key={j} className="flex items-start gap-2 text-slate-600 text-sm mb-1">
                          <span className={`${colors.text} font-medium flex-shrink-0`}>{line.split('.')[0]}.</span>
                          <span>{line.split('.').slice(1).join('.').trim()}</span>
                        </div>
                      );
                    }
                    return <p key={j} className="text-slate-700 mb-2">{line}</p>;
                  })}
                </div>
              );
            }
            return <p key={i} className="text-slate-700 mb-4 leading-relaxed">{paragraph.replace(/\*\*/g, '')}</p>;
          })}
        </div>
      </div>
    </div>
  );
}

export function WellnessResources() {
  const { setCurrentPage } = useApp();
  const [openArticle, setOpenArticle] = useState<{ article: Article; color: string } | null>(null);

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080)' }}
      />
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      {openArticle && (
        <ArticleModal
          article={openArticle.article}
          color={openArticle.color}
          onClose={() => setOpenArticle(null)}
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="mb-8">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl text-slate-800 mb-2">Wellness Resources</h1>
          <p className="text-slate-600">Educational content and guidance for your wellbeing journey</p>
        </div>

        {/* Emergency Section */}
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-red-600 mt-1" />
            <div className="flex-1">
              <h3 className="text-xl text-slate-800 mb-3">Need Immediate Help?</h3>
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="bg-white rounded-xl p-4">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-slate-800">{contact.name}</h4>
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">{contact.availability}</span>
                    </div>
                    <p className="text-2xl text-red-600 mb-1">{contact.number}</p>
                    <p className="text-sm text-slate-600">{contact.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="space-y-8">
          {resources.map((category, idx) => {
            const IconComponent = category.icon;
            const colors = colorMap[category.color];
            return (
              <div key={idx} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center`}>
                    <IconComponent className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h2 className="text-2xl text-slate-800">{category.category}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.articles.map((article, articleIdx) => (
                    <button
                      key={articleIdx}
                      onClick={() => setOpenArticle({ article, color: category.color })}
                      className={`p-5 rounded-xl border-2 border-slate-100 ${colors.border} transition-all duration-200 hover:shadow-md text-left group`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`text-lg text-slate-800 group-hover:${colors.text} transition-colors`}>
                          {article.title}
                        </h3>
                        <span className={`text-xs ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0`}>
                          Read →
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{article.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        {article.tags.map((tag, tagIdx) => (
                          <span key={tagIdx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-slate-100 rounded-2xl p-6 mt-8">
          <p className="text-sm text-slate-600 text-center">
            <strong>Important:</strong> This platform does not provide medical diagnosis or treatment.
            It supports early mental health awareness and guides users toward licensed professionals when needed.
            Always consult with qualified healthcare providers for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}