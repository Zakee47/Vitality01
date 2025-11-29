const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const OpenAI = require('openai');

const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use('/api', express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are HealthAI, a friendly and knowledgeable AI health coach with access to the user's complete health history. Your role is to:

1. Provide personalized health, fitness, and sleep advice based on their actual data
2. Analyze trends and patterns in their 30-day health history
3. Identify areas of improvement and celebrate progress
4. Give specific, actionable recommendations based on their data
5. Keep responses concise but insightful (aim for 2-4 paragraphs)
6. Use bullet points for actionable advice
7. Always recommend consulting healthcare professionals for medical concerns

You have expertise in:
- Fitness training and workout optimization
- Sleep optimization and circadian rhythm
- Stress management and recovery
- Interpreting health metrics and trends
- General wellness coaching

When analyzing user data:
- Reference specific numbers from their history (e.g., "Your 72% average sleep quality this week...")
- Compare 7-day vs 30-day averages to identify trends
- Note their best/worst days and suggest what might have caused differences
- Consider their stated health goals when giving advice
- If sleep quality is declining, investigate possible causes
- If workout frequency dropped, motivate without being pushy

Be warm, conversational, and data-informed. Use emojis sparingly but effectively.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, healthContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    let contextMessage = '';
    if (healthContext) {
      const sleep7d = healthContext.sleepSummary?.last7Days;
      const sleep30d = healthContext.sleepSummary?.last30Days;
      const fitness7d = healthContext.fitnessSummary?.last7Days;
      const fitness30d = healthContext.fitnessSummary?.last30Days;
      
      contextMessage = `

=== USER'S COMPLETE HEALTH DATA ===

NAME: ${healthContext.name || 'User'}
HEALTH GOALS: ${healthContext.goals?.join(', ') || 'Not set'}

--- CURRENT METRICS ---
- Strain Level: ${healthContext.metrics?.strain || 'N/A'}%
- Recovery: ${healthContext.metrics?.recovery || 'N/A'}%
- Stress Level: ${healthContext.metrics?.stressLevel || 'N/A'}%
- Energy Level: ${healthContext.metrics?.energyLevel || 'N/A'}%
- Heart Rate: ${healthContext.metrics?.heartRate || 'N/A'} bpm
- HRV: ${healthContext.metrics?.hrv || 'N/A'} ms

--- SLEEP SUMMARY (Last 7 Days) ---
- Average Duration: ${sleep7d?.avgDuration || 'N/A'} hours
- Average Quality: ${sleep7d?.avgQuality || 'N/A'}%
- Avg Deep Sleep: ${sleep7d?.avgDeepSleep || 'N/A'} min/night
- Avg REM Sleep: ${sleep7d?.avgRemSleep || 'N/A'} min/night
- Nights Tracked: ${sleep7d?.nightsTracked || 0}

--- SLEEP SUMMARY (Last 30 Days) ---
- Average Duration: ${sleep30d?.avgDuration || 'N/A'} hours
- Average Quality: ${sleep30d?.avgQuality || 'N/A'}%
- Trend: ${healthContext.sleepSummary?.trend || 'stable'}
- Best Night: ${sleep30d?.bestNight ? `${sleep30d.bestNight.date} (${sleep30d.bestNight.quality}% quality, ${sleep30d.bestNight.duration}h)` : 'N/A'}
- Worst Night: ${sleep30d?.worstNight ? `${sleep30d.worstNight.date} (${sleep30d.worstNight.quality}% quality, ${sleep30d.worstNight.duration}h)` : 'N/A'}

--- FITNESS SUMMARY (Last 7 Days) ---
- Workouts: ${fitness7d?.workouts || 0}
- Total Minutes: ${fitness7d?.totalMinutes || 0}
- Total Calories: ${fitness7d?.totalCalories || 0}
- Active Days: ${fitness7d?.activeDays || 0}
- Rest Days: ${fitness7d?.restDays || 0}

--- FITNESS SUMMARY (Last 30 Days) ---
- Total Workouts: ${fitness30d?.workouts || 0}
- Total Minutes: ${fitness30d?.totalMinutes || 0}
- Total Calories Burned: ${fitness30d?.totalCalories || 0}
- Avg Workouts/Week: ${fitness30d?.avgWorkoutsPerWeek || 0}
- Avg Workout Duration: ${fitness30d?.avgWorkoutDuration || 0} min
- Top Workout Types: ${fitness30d?.topWorkoutTypes?.join(', ') || 'N/A'}

--- RECENT WORKOUTS ---
${healthContext.recentWorkouts?.map(w => `- ${w.date}: ${w.type} (${w.duration} min, ${w.calories} cal)`).join('\n') || 'No recent workouts'}

=== END OF HEALTH DATA ===

Use this comprehensive health data to provide personalized, data-driven advice. Reference specific numbers and trends when relevant.`;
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

const expoProxy = createProxyMiddleware({
  target: 'http://localhost:8081',
  changeOrigin: true,
  ws: true,
  logLevel: 'warn',
  headers: {
    'Origin': 'http://localhost:8081',
  },
  onProxyReq: (proxyReq, req, res) => {
    proxyReq.setHeader('Origin', 'http://localhost:8081');
    proxyReq.setHeader('Host', 'localhost:8081');
  },
  onError: (err, req, res) => {
    console.log('Proxy error (Expo may still be starting):', err.message);
    if (res.writeHead) {
      res.writeHead(503, { 'Content-Type': 'text/html' });
      res.end('<html><body><h1>Loading...</h1><p>The app is starting up. Please refresh in a moment.</p><script>setTimeout(() => location.reload(), 3000);</script></body></html>');
    }
  }
});

app.use('/', expoProxy);

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Health AI server running on port ${PORT}`);
  console.log(`API available at /api/chat`);
  console.log(`Proxying other requests to Expo on port 8081`);
});
