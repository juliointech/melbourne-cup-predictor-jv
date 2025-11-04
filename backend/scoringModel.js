/**
 * Quantitative Prediction Model for 2025 Melbourne Cup
 * Assumes: Soft 7 to Heavy 8 track conditions
 */

/**
 * Parse record string (format: "7:2-2" = Starts:Wins-Places)
 * Returns: { starts, wins, places }
 */
function parseRecord(recordStr) {
  if (!recordStr || recordStr === '0:0-0') {
    return { starts: 0, wins: 0, places: 0 };
  }
  
  const match = recordStr.match(/(\d+):(\d+)-(\d+)/);
  if (match) {
    return {
      starts: parseInt(match[1]) || 0,
      wins: parseInt(match[2]) || 0,
      places: parseInt(match[3]) || 0
    };
  }
  return { starts: 0, wins: 0, places: 0 };
}

/**
 * Factor 1: Wet Track Performance (40% Weighting)
 * Most critical filter for rain-affected ground
 */
function scoreWetTrackPerformance(horse) {
  const softRecord = parseRecord(horse.softRecord);
  const heavyRecord = parseRecord(horse.heavyRecord);
  
  let score = 0;
  const maxScore = 100;
  
  // Positive Signals
  // Heavy track specialists - multiple wins/placings
  if (heavyRecord.starts > 0) {
    const winRate = heavyRecord.wins / heavyRecord.starts;
    const placeRate = (heavyRecord.wins + heavyRecord.places) / heavyRecord.starts;
    
    if (heavyRecord.wins >= 1) {
      score += 40; // Specialist bonus
    }
    if (heavyRecord.wins >= 2) {
      score += 20; // Elite specialist
    }
    if (placeRate >= 0.5 && heavyRecord.starts >= 2) {
      score += 15; // Consistent wet tracker
    }
  }
  
  // Soft track form - multiple wins
  if (softRecord.wins >= 2) {
    score += 20;
  }
  if (softRecord.wins >= 3) {
    score += 15;
  }
  if (softRecord.wins >= 1 && softRecord.starts >= 5) {
    score += 10; // Proven soft track ability
  }
  
  // Negative Signals - Major Penalties
  // Untried on Heavy ground - CRITICAL RISK
  if (heavyRecord.starts === 0) {
    score -= 50; // Major data gap penalty
  }
  
  // No soft track experience
  if (softRecord.starts === 0) {
    score -= 30;
  }
  
  // Poor heavy record despite tries
  if (heavyRecord.starts > 0 && heavyRecord.wins === 0 && heavyRecord.places === 0) {
    score -= 25;
  }
  
  // Ensure score is between 0 and maxScore
  return Math.max(0, Math.min(maxScore, score));
}

/**
 * Factor 2: Weight Penalty (25% Weighting)
 * Heavy track amplifies weight effect
 */
function scoreWeight(horse) {
  const weight = parseFloat(horse.weight) || 0;
  let score = 100;
  
  // Severe penalty for 57kg+
  if (weight >= 59.0) {
    score -= 80; // Historical precedent - no winner since 1969
  } else if (weight >= 57.0) {
    score -= 60; // Very difficult on heavy track
  } else if (weight >= 56.0) {
    score -= 40; // Still challenging
  }
  
  // Sweet spot bonus (51kg to 55.5kg)
  if (weight >= 51.0 && weight <= 55.5) {
    score += 30; // Historical sweet spot
  }
  
  // Optimal range (51-53.5kg) - highest bonus
  if (weight >= 51.0 && weight <= 53.5) {
    score += 20; // Premium range
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Factor 3: Stamina & Distance Query (15% Weighting)
 * Heavy track makes race run like 3600m
 */
function scoreStamina(horse) {
  let score = 50; // Base score
  
  const record3200m = horse.record3200m || '';
  
  // Extract the record part (before parentheses if present)
  const recordPart = record3200m.split('(')[0].trim();
  const parsed = parseRecord(recordPart);
  
  // Positive Signals
  // Proven at 3200m with wins
  if (parsed.wins > 0) {
    score += 40; // Has won at distance
  }
  
  // Has placed at 3200m
  if (parsed.places > 0) {
    score += 25; // Has placed
  }
  
  // Has run at 3200m
  if (parsed.starts > 0) {
    score += 20; // Experience at distance
  }
  
  // Check for win mentions in text
  if (record3200m.toLowerCase().includes('win') || record3200m.includes('1st')) {
    score += 30;
  }
  
  // Negative Signals
  // Distance query - poor results at distance
  if (record3200m.includes('12th') || record3200m.includes('14th') || record3200m.includes('18th') || record3200m.includes('11th')) {
    score -= 30; // Distance query penalty
  }
  
  // Multiple poor runs
  if (parsed.starts > 0 && parsed.wins === 0 && parsed.places === 0) {
    score -= 20; // Tried but failed
  }
  
  // No 3200m experience
  if (!record3200m || record3200m === '0:0-0' || parsed.starts === 0) {
    score -= 25; // Unknown stamina
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Factor 4: Barrier Draw (10% Weighting)
 * Wide barriers force energy waste on heavy track
 */
function scoreBarrier(horse) {
  const barrier = parseInt(horse.barrier) || 0;
  let score = 50; // Base score
  
  // Negative Signals - Wide barriers
  if (barrier >= 18) {
    score -= 40; // Major penalty
  } else if (barrier >= 15) {
    score -= 20; // Moderate penalty
  }
  
  // Positive Signals - Golden barriers (4-12)
  if (barrier >= 4 && barrier <= 12) {
    score += 30; // Good position saving
  }
  
  // Premium barriers (4-8)
  if (barrier >= 4 && barrier <= 8) {
    score += 20; // Excellent position
  }
  
  // Barrier 1-3 can be tricky but acceptable
  if (barrier >= 1 && barrier <= 3) {
    score += 10;
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Factor 5: Current Form (10% Weighting)
 * Must be in good form
 */
function scoreCurrentForm(horse) {
  let score = 50; // Base score
  const keyLeadUp = (horse.keyLeadUp || '').toLowerCase();
  
  // Positive Signals
  // Strong lead-up in key trial
  if (keyLeadUp.includes('caulfield cup')) {
    if (keyLeadUp.includes('1st') || keyLeadUp.includes('2nd') || keyLeadUp.includes('3rd')) {
      score += 40; // Excellent form
    } else if (keyLeadUp.includes('4th') || keyLeadUp.includes('5th')) {
      score += 25; // Good form
    }
  }
  
  // Other strong lead-up runs
  if (keyLeadUp.includes('1st') || keyLeadUp.includes('win')) {
    score += 30;
  }
  if (keyLeadUp.includes('2nd')) {
    score += 20;
  }
  if (keyLeadUp.includes('3rd')) {
    score += 15;
  }
  
  // Negative Signals
  // Poor recent form
  if (keyLeadUp.includes('8th') || keyLeadUp.includes('9th') || keyLeadUp.includes('10th')) {
    score -= 20;
  }
  if (keyLeadUp.includes('18th') || keyLeadUp.includes('14th') || keyLeadUp.includes('12th')) {
    score -= 30; // Very poor form
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate overall score for a horse (Heavy Track Model)
 * Returns scored horse with breakdown
 * Model: Wet Track (40%), Weight (25%), Stamina (20%), Barrier (10%), Form (5%)
 */
function calculateHeavyTrackScore(horse) {
  const factor1 = scoreWetTrackPerformance(horse);
  const factor2 = scoreWeight(horse);
  const factor3 = scoreStamina(horse);
  const factor4 = scoreBarrier(horse);
  const factor5 = scoreCurrentForm(horse);
  
  // Weighted calculation for Heavy Track
  const totalScore = (
    factor1 * 0.40 +  // Wet Track: 40%
    factor2 * 0.25 +  // Weight: 25%
    factor3 * 0.20 +  // Stamina: 20%
    factor4 * 0.10 +  // Barrier: 10%
    factor5 * 0.05    // Form: 5%
  );
  
  return {
    ...horse,
    scores: {
      wetTrack: Math.round(factor1 * 10) / 10,
      weight: Math.round(factor2 * 10) / 10,
      stamina: Math.round(factor3 * 10) / 10,
      barrier: Math.round(factor4 * 10) / 10,
      form: Math.round(factor5 * 10) / 10,
      total: Math.round(totalScore * 10) / 10
    },
    factorBreakdown: {
      factor1: { name: 'Wet Track Performance', score: Math.round(factor1 * 10) / 10, weight: 40 },
      factor2: { name: 'Weight Penalty', score: Math.round(factor2 * 10) / 10, weight: 25 },
      factor3: { name: 'Stamina & Distance', score: Math.round(factor3 * 10) / 10, weight: 20 },
      factor4: { name: 'Barrier Draw', score: Math.round(factor4 * 10) / 10, weight: 10 },
      factor5: { name: 'Current Form', score: Math.round(factor5 * 10) / 10, weight: 5 }
    }
  };
}

/**
 * Score Class/Lead-up Form (for Good Track Model)
 * 40% Weighting - Prioritizes elite G1 form and strong recent finishes
 */
function scoreClassForm(horse) {
  let score = 50; // Base score
  const keyLeadUp = (horse.keyLeadUp || '').toLowerCase();
  
  // Positive Signals - Elite G1 form
  if (keyLeadUp.includes('caulfield cup') || keyLeadUp.includes('cox plate') || 
      keyLeadUp.includes('irish st leger') || keyLeadUp.includes('st leger')) {
    if (keyLeadUp.includes('1st') || keyLeadUp.includes('win')) {
      score += 50; // Elite G1 winner
    } else if (keyLeadUp.includes('2nd')) {
      score += 40; // Elite G1 placed
    } else if (keyLeadUp.includes('3rd')) {
      score += 30; // Elite G1 placed
    } else if (keyLeadUp.includes('4th') || keyLeadUp.includes('5th')) {
      score += 20; // Good G1 form
    }
  }
  
  // Other strong lead-up runs
  if (keyLeadUp.includes('1st') || keyLeadUp.includes('win')) {
    score += 30;
  } else if (keyLeadUp.includes('2nd')) {
    score += 25;
  } else if (keyLeadUp.includes('3rd')) {
    score += 20;
  } else if (keyLeadUp.includes('4th')) {
    score += 15;
  }
  
  // Negative Signals - Poor recent form
  if (keyLeadUp.includes('8th') || keyLeadUp.includes('9th') || keyLeadUp.includes('10th')) {
    score -= 20;
  }
  if (keyLeadUp.includes('18th') || keyLeadUp.includes('14th') || keyLeadUp.includes('12th')) {
    score -= 35; // Very poor form
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Score Dry Track Specialists (for Good Track Model)
 * 5% Weighting - Bonus for horses needing good tracks
 */
function scoreDryTrackSpecialists(horse) {
  const softRecord = parseRecord(horse.softRecord);
  const heavyRecord = parseRecord(horse.heavyRecord);
  let score = 50; // Base score
  
  // Bonus: Horses with zero or poor wet track form (they need good tracks)
  if (heavyRecord.starts === 0 && softRecord.starts === 0) {
    score += 30; // Untried on wet = likely needs good track
  } else if (heavyRecord.starts > 0 && heavyRecord.wins === 0 && heavyRecord.places === 0) {
    score += 20; // Poor wet form = needs good track
  } else if (softRecord.starts > 0 && softRecord.wins === 0 && softRecord.places === 0) {
    score += 15;
  }
  
  // Penalty: Horses whose connections wanted rain
  // This would need to be in notes or other field - for now we'll check if they have strong wet form
  if (heavyRecord.wins >= 2 || softRecord.wins >= 3) {
    score -= 20; // Strong wet tracker = might not need good track
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate overall score for a horse (Good Track Model)
 * Returns scored horse with breakdown
 * Model: Class/Form (40%), Stamina (25%), Weight (20%), Barrier (10%), Dry Track (5%)
 */
function calculateGoodTrackScore(horse) {
  const factor1 = scoreClassForm(horse);
  const factor2 = scoreWeight(horse);
  const factor3 = scoreStamina(horse);
  const factor4 = scoreBarrier(horse);
  const factor5 = scoreDryTrackSpecialists(horse);
  
  // Weighted calculation for Good Track
  const totalScore = (
    factor1 * 0.40 +  // Class/Form: 40%
    factor3 * 0.25 +  // Stamina: 25%
    factor2 * 0.20 +  // Weight: 20%
    factor4 * 0.10 +  // Barrier: 10%
    factor5 * 0.05    // Dry Track Specialists: 5%
  );
  
  return {
    ...horse,
    scores: {
      classForm: Math.round(factor1 * 10) / 10,
      weight: Math.round(factor2 * 10) / 10,
      stamina: Math.round(factor3 * 10) / 10,
      barrier: Math.round(factor4 * 10) / 10,
      dryTrack: Math.round(factor5 * 10) / 10,
      total: Math.round(totalScore * 10) / 10
  },
    factorBreakdown: {
      factor1: { name: 'Class / Lead-up Form', score: Math.round(factor1 * 10) / 10, weight: 40 },
      factor3: { name: 'Stamina & Distance', score: Math.round(factor3 * 10) / 10, weight: 25 },
      factor2: { name: 'Weight Penalty', score: Math.round(factor2 * 10) / 10, weight: 20 },
      factor4: { name: 'Barrier Draw', score: Math.round(factor4 * 10) / 10, weight: 10 },
      factor5: { name: 'Dry Track Specialists', score: Math.round(factor5 * 10) / 10, weight: 5 }
    }
  };
}

/**
 * Calculate overall score for a horse (default - uses Heavy Track)
 * Returns scored horse with breakdown
 */
function scoreHorse(horse) {
  return calculateHeavyTrackScore(horse);
}

/**
 * Score all horses and return ranked list
 * @param {Array} horses - Array of horse objects
 * @param {String} trackCondition - 'Good', 'Heavy', or 'Likely' (defaults to Heavy)
 */
function calculatePredictions(horses, trackCondition = 'Heavy') {
  // Use appropriate scoring model based on track condition
  const scoredHorses = horses.map(horse => {
    if (trackCondition === 'Good') {
      return calculateGoodTrackScore(horse);
    } else {
      // Heavy or Likely both use Heavy Track model
      return calculateHeavyTrackScore(horse);
    }
  });
  
  // Sort by total score (descending)
  scoredHorses.sort((a, b) => b.scores.total - a.scores.total);
  
  // Add ranking
  scoredHorses.forEach((horse, index) => {
    horse.rank = index + 1;
  });
  
  return scoredHorses;
}

module.exports = {
  calculatePredictions,
  calculateHeavyTrackScore,
  calculateGoodTrackScore,
  scoreHorse,
  parseRecord
};

