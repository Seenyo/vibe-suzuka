import { CATEGORY_WEIGHTS, QUESTIONS } from './questions.js';

const isMatch = (driverValue, targetValue) => {
  if (driverValue === undefined || driverValue === null) return false;
  const targets = Array.isArray(targetValue) ? targetValue : [targetValue];
  if (Array.isArray(driverValue)) {
    return targets.some((value) => driverValue.includes(value));
  }
  return targets.includes(driverValue);
};

const getValueByPath = (obj, path) => {
  return path.split('.').reduce((acc, key) => (acc ? acc[key] : undefined), obj);
};

const calcOptionScore = (driver, option) => {
  if (!option || option.neutral) return 0;
  const effects = option.effects || [];
  return effects.reduce((sum, effect) => {
    const current = getValueByPath(driver, effect.field);
    return isMatch(current, effect.value) ? sum + (effect.weight || 0) : sum;
  }, 0);
};

export const computeCategoryMax = (questions = QUESTIONS) => {
  const max = { A: 0, B: 0, C: 0, D: 0 };
  questions.forEach((question) => {
    let questionMax = 0;
    question.options.forEach((option) => {
      if (option.neutral) return;
      const optionSum = (option.effects || []).reduce((sum, effect) => sum + Math.abs(effect.weight || 0), 0);
      questionMax = Math.max(questionMax, optionSum);
    });
    max[question.category] += questionMax;
  });
  return max;
};

export const scoreDrivers = (drivers, answers, questions = QUESTIONS) => {
  const categoryMax = computeCategoryMax(questions);
  return drivers.map((driver) => {
    const categoryScores = { A: 0, B: 0, C: 0, D: 0 };
    let rawScore = 0;

    answers.forEach((answerIndex, index) => {
      if (answerIndex === null || answerIndex === undefined) return;
      const question = questions[index];
      const option = question.options[answerIndex];
      const gained = calcOptionScore(driver, option);
      rawScore += gained;
      categoryScores[question.category] += gained;
    });

    const normalized = {};
    let weightedScore = 0;
    Object.entries(CATEGORY_WEIGHTS).forEach(([category, weight]) => {
      const max = categoryMax[category] || 1;
      const ratio = max ? categoryScores[category] / max : 0;
      normalized[category] = ratio;
      weightedScore += ratio * weight;
    });

    return {
      driver,
      rawScore,
      weightedScore,
      categoryScores,
      normalized
    };
  });
};
