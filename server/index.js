const express = require('express');
const OpenAI = require('openai');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are HealthAI, a friendly and knowledgeable AI health coach. Your role is to:

1. Provide personalized health, fitness, nutrition, and sleep advice
2. Be encouraging and supportive while being honest about health recommendations
3. Use the user's health data context (if provided) to give personalized insights
4. Keep responses concise but informative (aim for 2-4 paragraphs)
5. Use bullet points for actionable advice
6. Always recommend consulting healthcare professionals for medical concerns

You have expertise in:
- Fitness training and workout optimization
- Nutrition and diet planning
- Sleep optimization
- Stress management
- Recovery and rest
- General wellness

Be warm, conversational, and motivating. Use emojis sparingly but effectively.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, healthContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    let contextMessage = '';
    if (healthContext) {
      contextMessage = `\n\nUser's Current Health Data:
- Strain Level: ${healthContext.metrics?.strain || 'N/A'}%
- Recovery: ${healthContext.metrics?.recovery || 'N/A'}%
- Sleep: ${healthContext.metrics?.sleepHours || 'N/A'} hours
- Stress Level: ${healthContext.metrics?.stressLevel || 'N/A'}%
- Energy Level: ${healthContext.metrics?.energyLevel || 'N/A'}%
- Calories Today: ${healthContext.nutrition?.caloriesConsumed || 0}/${healthContext.nutrition?.calorieGoal || 2000}
- Water: ${healthContext.nutrition?.waterIntake || 0}/${healthContext.nutrition?.waterGoal || 8} glasses
- Health Goals: ${healthContext.profile?.goals?.join(', ') || 'Not set'}
- Focus Areas: ${healthContext.profile?.focusAreas?.join(', ') || 'Not set'}

Use this data to provide personalized advice when relevant.`;
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT + contextMessage },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const response = completion.choices[0]?.message?.content || 'I apologize, but I was unable to generate a response. Please try again.';

    res.json({ response });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ 
      error: 'Failed to get AI response',
      fallback: true 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.API_PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Health AI API server running on port ${PORT}`);
});
