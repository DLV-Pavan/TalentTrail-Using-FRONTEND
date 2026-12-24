export const PIPELINE_STAGES = [
  'Applied',
  'Screening',
  'Interview',
  'Offer',
  'Hired',
  'Rejected'
];

export const STAGE_META = {
  Applied: {
    color: '#64748B',
    bgSoft: '#F1F5F9',
    icon: 'bi-inbox',
    description: 'New candidate submissions'
  },
  Screening: {
    color: '#D97706',
    bgSoft: '#FEF3C7',
    icon: 'bi-search',
    description: 'Resume & initial HR screening'
  },
  Interview: {
    color: '#2563EB',
    bgSoft: '#DBEAFE',
    icon: 'bi-laptop',
    description: 'Technical & system design rounds'
  },
  Offer: {
    color: '#4F46E5',
    bgSoft: '#E0E7FF',
    icon: 'bi-file-earmark-check',
    description: 'Compensation & offer extended'
  },
  Hired: {
    color: '#059669',
    bgSoft: '#D1FAE5',
    icon: 'bi-award',
    description: 'Offer accepted & onboarding'
  },
  Rejected: {
    color: '#DC2626',
    bgSoft: '#FEE2E2',
    icon: 'bi-x-circle',
    description: 'Closed or not selected'
  }
};

export const RECOMMENDATION_OPTIONS = [
  { value: 'Strong Hire', badgeClass: 'bg-success text-white' },
  { value: 'Hire', badgeClass: 'bg-primary text-white' },
  { value: 'Hold', badgeClass: 'bg-warning text-dark' },
  { value: 'No Hire', badgeClass: 'bg-danger text-white' }
];

export const getRecommendationBadgeClass = (recommendation) => {
  const match = RECOMMENDATION_OPTIONS.find((r) => r.value === recommendation);
  return match ? match.badgeClass : 'bg-secondary text-white';
};

export const computeScorecardAverage = (scorecard) => {
  if (!scorecard) return 0;
  const total =
    Number(scorecard.technicalScore || 0) +
    Number(scorecard.problemSolvingScore || 0) +
    Number(scorecard.communicationScore || 0);
  return Number((total / 3).toFixed(1));
};
