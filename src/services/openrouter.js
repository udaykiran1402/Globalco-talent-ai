// OpenRouter LLM Service Integration
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function analyzeResumeWithOpenRouter(resumeText, job) {
  try {
    const prompt = `You are an expert AI Technical Recruiter & ATS Evaluator.
Evaluate candidate resume text against the following job opening:

JOB TITLE: ${job.title}
COMPANY: ${job.company}
REQUIRED TECH TAGS: ${job.tags ? job.tags.join(', ') : ''}
JOB DESCRIPTION: ${job.description || ''}

CANDIDATE RESUME:
"""
${resumeText.substring(0, 2000)}
"""

Evaluate strictly and return JSON with keys:
{
  "score": (integer percentage between 35 and 98 based on real relevance),
  "matchedSkills": ["skill1", "skill2"],
  "missingKeywords": ["keyword1", "keyword2"],
  "recommendations": ["tip1", "tip2"],
  "coverLetter": "Tailored 3-paragraph professional cover letter"
}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "Globalco Talent AI"
      },
      body: JSON.stringify({
        model: "openrouter/free",
        max_tokens: 450,
        messages: [
          { role: "system", content: "You are a JSON-only response bot. Output valid JSON only." },
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();
    if (data.choices && data.choices[0] && data.choices[0].message) {
      const content = data.choices[0].message.content;
      // Extract JSON string from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          score: Math.min(98, Math.max(35, parseInt(parsed.score) || 85)),
          matchedSkills: parsed.matchedSkills || job.tags || [],
          missingKeywords: parsed.missingKeywords || ["Cloud Infrastructure"],
          recommendations: parsed.recommendations || ["Highlight quantitative metrics."],
          coverLetter: parsed.coverLetter || ""
        };
      }
    }
    return null;
  } catch (err) {
    console.warn("OpenRouter API fallback:", err);
    return null;
  }
}
