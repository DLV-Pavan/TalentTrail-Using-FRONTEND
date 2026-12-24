import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { PIPELINE_STAGES, STAGE_META, RECOMMENDATION_OPTIONS } from '../constants/pipeline';

const DEPT_COLORS = ['#2563EB', '#0D9488', '#4F46E5', '#D97706', '#DC2626', '#64748B'];

export default function AnalyticsCharts({ jobs = [], applications = [], interviews = [], scorecards = [] }) {
  const funnelData = PIPELINE_STAGES.map((stage) => ({
    stage,
    count: applications.filter((a) => a.stage === stage).length,
    fill: STAGE_META[stage]?.color || '#2563EB'
  }));

  const deptMap = {};
  const sourceItems = applications.length > 0 ? applications : jobs;
  sourceItems.forEach((item) => {
    const dept = item.department || 'Engineering';
    deptMap[dept] = (deptMap[dept] || 0) + 1;
  });
  const deptData = Object.entries(deptMap).map(([name, value]) => ({ name, value }));

  const totalScorecards = scorecards.length;
  const avgMetric = (field) => {
    if (totalScorecards === 0) return 0;
    const sum = scorecards.reduce((acc, s) => acc + Number(s[field] || 0), 0);
    return Number((sum / totalScorecards).toFixed(2));
  };

  const scorecardAverages = [
    { metric: 'Technical', score: avgMetric('technicalScore'), fullMark: 5 },
    { metric: 'Problem Solving', score: avgMetric('problemSolvingScore'), fullMark: 5 },
    { metric: 'Communication', score: avgMetric('communicationScore'), fullMark: 5 }
  ];

  const recommendationCounts = RECOMMENDATION_OPTIONS.map((opt) => ({
    ...opt,
    count: scorecards.filter((s) => s.recommendation === opt.value).length
  }));

  const completedInterviews = interviews.filter((i) => i.status === 'completed').length;
  const scheduledInterviews = interviews.filter((i) => i.status === 'scheduled').length;

  return (
    <div className="row g-4 mt-2">
      <div className="col-12 col-lg-7">
        <div className="card custom-card p-4 h-100 shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="fw-bold text-dark mb-0">
                <i className="bi bi-bar-chart-steps text-primary me-2"></i>
                Executive Hiring Pipeline Funnel
              </h5>
              <small className="text-muted">Candidate distribution across recruitment stages</small>
            </div>
            <span className="badge bg-light text-dark border">{applications.length} Total Applicants</span>
          </div>

          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="stage" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '0.85rem' }} />
                <Bar dataKey="count" name="Candidates" radius={[6, 6, 0, 0]} barSize={38}>
                  {funnelData.map((entry, idx) => (
                    <Cell key={`funnel-${idx}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-5">
        <div className="card custom-card p-4 h-100 shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="fw-bold text-dark mb-0">
                <i className="bi bi-pie-chart-fill text-info me-2"></i>
                Talent Demand by Department
              </h5>
              <small className="text-muted">Share of active applications per business unit</small>
            </div>
          </div>

          {deptData.length === 0 ? (
            <div className="text-center text-muted py-5 small">No department data available yet.</div>
          ) : (
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={58}
                    outerRadius={92}
                    paddingAngle={4}
                  >
                    {deptData.map((entry, index) => (
                      <Cell key={`dept-${index}`} fill={DEPT_COLORS[index % DEPT_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '0.85rem' }} />
                  <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="col-12">
        <div className="card custom-card p-4 shadow-sm">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-7">
              <div className="mb-3">
                <h5 className="fw-bold text-dark mb-0">
                  <i className="bi bi-stars text-warning me-2"></i>
                  Technical Evaluation Benchmarks (1–5 Scale)
                </h5>
                <small className="text-muted">
                  Average candidate rubric scores across {totalScorecards} submitted interviewer scorecard(s)
                </small>
              </div>
              <div style={{ width: '100%', height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={scorecardAverages} layout="vertical" margin={{ top: 5, right: 24, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} tick={{ fontSize: 12 }} />
                    <YAxis dataKey="metric" type="category" width={115} tick={{ fontSize: 12, fill: '#334155' }} />
                    <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '0.85rem' }} />
                    <Bar dataKey="score" name="Avg Rating" fill="#2563EB" radius={[0, 6, 6, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="p-3 bg-light rounded-3 border">
                <h6 className="fw-bold text-dark mb-3">Interview &amp; Decision Summary</h6>
                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <div className="p-2 bg-white rounded-3 border text-center">
                      <div className="fs-4 fw-bold text-warning">{scheduledInterviews}</div>
                      <div className="text-muted" style={{ fontSize: '0.72rem' }}>Pending Interviews</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-2 bg-white rounded-3 border text-center">
                      <div className="fs-4 fw-bold text-success">{completedInterviews}</div>
                      <div className="text-muted" style={{ fontSize: '0.72rem' }}>Evaluated Rounds</div>
                    </div>
                  </div>
                </div>

                <div className="small fw-semibold text-muted mb-2">Hiring Recommendations</div>
                <div className="d-flex flex-wrap gap-2">
                  {recommendationCounts.map((rec) => (
                    <span key={rec.value} className={`badge ${rec.badgeClass} px-3 py-2`}>
                      {rec.value}: {rec.count}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
