import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAiMatchScore } from './mockJobs.js';

test('does not over-score senior jobs for fresher resumes', () => {
  const resume = 'B.Tech graduate in AI/ML with internship experience in Python, Docker, FastAPI, React, LangChain, LLMs, AWS and Git. Interested in building AI products and learning new tools.';

  const score = calculateAiMatchScore(
    resume,
    ['React', 'Python', 'Docker', 'AWS', 'FastAPI', 'LangChain', 'LLMs'],
    'Senior Full Stack Engineer (AI Platforms)'
  );

  assert.ok(score < 70, `expected a lower score for a senior mismatch, received ${score}`);
});
