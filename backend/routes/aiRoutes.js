const express = require('express');
const router = express.Router();

// Dummy AI logic for categorizing and analyzing requests
// @route POST /api/ai/analyze-request
router.post('/analyze-request', (req, res) => {
  const { title, description } = req.body;
  const text = `${title} ${description}`.toLowerCase();
  
  let category = 'Other';
  let tags = [];
  let urgency = 'Medium';
  let summary = description ? description.substring(0, 100) + '...' : '';

  if (text.includes('urgent') || text.includes('emergency') || text.includes('asap')) {
    urgency = 'Critical';
    tags.push('urgent');
  } else if (text.includes('soon') || text.includes('quick')) {
    urgency = 'High';
  }

  if (text.includes('code') || text.includes('react') || text.includes('javascript')) {
    category = 'Technology';
    tags.push('coding');
  } else if (text.includes('design') || text.includes('ui') || text.includes('figma')) {
    category = 'Design';
    tags.push('design');
  } else if (text.includes('math') || text.includes('homework') || text.includes('study')) {
    category = 'Education';
    tags.push('tutoring');
  }

  res.json({ category, tags, urgency, summary });
});

// @route POST /api/ai/suggest-skills
router.post('/suggest-skills', (req, res) => {
  const { interests } = req.body; // array of interests
  const suggestions = [];

  const interestStr = interests ? interests.join(' ').toLowerCase() : '';

  if (interestStr.includes('tech') || interestStr.includes('computer')) {
    suggestions.push('Web Development', 'Python', 'Tech Support');
  }
  if (interestStr.includes('art') || interestStr.includes('design')) {
    suggestions.push('Graphic Design', 'UI/UX', 'Illustration');
  }
  if (interestStr.includes('people') || interestStr.includes('help')) {
    suggestions.push('Mentoring', 'Event Organization', 'Translation');
  }

  if (suggestions.length === 0) {
    suggestions.push('Writing', 'General Help', 'Data Entry');
  }

  res.json({ suggestions });
});

module.exports = router;
