import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

const demoJobs = [
  {
    id: 1,
    title: 'Senior Java Spring Boot Developer',
    department: 'Engineering',
    location: 'Bengaluru / Hybrid',
    type: 'Full-time',
    experience: '5-8 years',
    salary: '18-28 LPA',
    status: 'open',
    postedOn: '2026-12-18',
    description: 'Design and deliver scalable enterprise Java services for the TalentTrail recruitment platform.',
    skills: ['Java 21', 'Spring Boot', 'Hibernate/JPA', 'MySQL', 'REST APIs']
  },
  {
    id: 2,
    title: 'React Frontend Engineer',
    department: 'Engineering',
    location: 'Hyderabad / Remote',
    type: 'Remote',
    experience: '3-5 years',
    salary: '12-20 LPA',
    status: 'open',
    postedOn: '2026-12-20',
    description: 'Build responsive and accessible recruitment workflows using React and modern frontend tooling.',
    skills: ['React', 'JavaScript', 'Bootstrap', 'REST APIs', 'Vite']
  },
  {
    id: 3,
    title: 'DevOps & Cloud Engineer',
    department: 'Infrastructure',
    location: 'Pune / Hybrid',
    type: 'Full-time',
    experience: '4-7 years',
    salary: '15-24 LPA',
    status: 'open',
    postedOn: '2026-12-16',
    description: 'Operate CI/CD pipelines and cloud infrastructure for secure, highly available services.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'GitHub Actions']
  },
  {
    id: 4,
    title: 'QA Automation Engineer',
    department: 'Quality Assurance',
    location: 'Chennai',
    type: 'Full-time',
    experience: '3-6 years',
    salary: '10-16 LPA',
    status: 'open',
    postedOn: '2026-12-14',
    description: 'Create robust UI and API automation coverage for enterprise recruitment products.',
    skills: ['Java', 'Selenium', 'Playwright', 'REST Assured', 'Cypress']
  },
  {
    id: 5,
    title: 'Product UI/UX Designer',
    department: 'Product Design',
    location: 'Mumbai / Hybrid',
    type: 'Contract',
    experience: '4-8 years',
    salary: '14-22 LPA',
    status: 'open',
    postedOn: '2026-12-12',
    description: 'Create intuitive hiring experiences and production-ready design systems.',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research']
  }
];

const demoApplications = [
  { id: 101, candidateId: '2', candidateName: 'Ravi Kumar', candidateEmail: 'ravi@developer.com', jobId: 1, jobTitle: 'Senior Java Spring Boot Developer', department: 'Engineering', appliedOn: '2026-12-19', updatedOn: '2026-12-22', stage: 'Interview' },
  { id: 102, candidateId: '2', candidateName: 'Ravi Kumar', candidateEmail: 'ravi@developer.com', jobId: 2, jobTitle: 'React Frontend Engineer', department: 'Engineering', appliedOn: '2026-12-21', updatedOn: '2026-12-23', stage: 'Screening' },
  { id: 103, candidateId: '3', candidateName: 'Priya Sharma', candidateEmail: 'priya@developer.com', jobId: 3, jobTitle: 'DevOps & Cloud Engineer', department: 'Infrastructure', appliedOn: '2026-12-17', updatedOn: '2026-12-20', stage: 'Applied' },
  { id: 104, candidateId: '4', candidateName: 'David Chen', candidateEmail: 'david.lead@talenttrail.com', jobId: 4, jobTitle: 'QA Automation Engineer', department: 'Quality Assurance', appliedOn: '2026-12-15', updatedOn: '2026-12-18', stage: 'Offer' }
];

const demoInterviews = [
  { id: 201, applicationId: 101, interviewerId: 4, interviewerName: 'David Chen', candidateName: 'Ravi Kumar', jobTitle: 'Senior Java Spring Boot Developer', scheduledAt: '2026-12-26T11:00:00', mode: 'Video', status: 'scheduled' },
  { id: 202, applicationId: 104, interviewerId: 4, interviewerName: 'David Chen', candidateName: 'David Chen', jobTitle: 'QA Automation Engineer', scheduledAt: '2026-12-27T15:30:00', mode: 'In person', status: 'scheduled' }
];

const demoInterviewers = [
  { id: 4, name: 'David Chen', email: 'david.lead@talenttrail.com', role: 'interviewer', title: 'Staff Software Engineer / Tech Lead' },
  { id: 6, name: 'Anita Rao', email: 'anita@talenttrail.com', role: 'interviewer', title: 'Engineering Manager' }
];

const clone = (value) => JSON.parse(JSON.stringify(value));
const readDemo = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : clone(fallback);
  } catch {
    return clone(fallback);
  }
};
const writeDemo = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The demo remains usable when browser storage is unavailable.
  }
};

const demoResponse = (data) => ({
  data,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {}
});

const handleDemoRequest = (config) => {
  const method = (config.method || 'get').toLowerCase();
  const url = (config.url || '').split('?')[0];
  const params = config.params || {};
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : (config.data || {});

  let jobs = readDemo('tt_demo_jobs', demoJobs);
  let applications = readDemo('tt_demo_applications', demoApplications);
  let interviews = readDemo('tt_demo_interviews', demoInterviews);
  let scorecards = readDemo('tt_demo_scorecards', []);

  if (url === '/jobs' && method === 'get') {
    const status = params.status;
    return demoResponse(status ? jobs.filter((job) => job.status === status) : clone(jobs));
  }
  if (/^\/jobs\/[^/]+$/.test(url) && method === 'get') {
    const id = Number(url.split('/').pop());
    return demoResponse(clone(jobs.find((job) => job.id === id) || null));
  }
  if (url === '/jobs' && method === 'post') {
    const created = { ...body, id: Math.max(0, ...jobs.map((job) => job.id)) + 1, status: body.status || 'open', postedOn: new Date().toISOString().slice(0, 10) };
    jobs.push(created);
    writeDemo('tt_demo_jobs', jobs);
    return demoResponse(clone(created));
  }
  if (/^\/jobs\/[^/]+$/.test(url) && method === 'put') {
    const id = Number(url.split('/').pop());
    jobs = jobs.map((job) => job.id === id ? { ...job, ...body } : job);
    writeDemo('tt_demo_jobs', jobs);
    return demoResponse(clone(jobs.find((job) => job.id === id)));
  }
  if (/^\/jobs\/[^/]+\/status$/.test(url) && method === 'patch') {
    const id = Number(url.split('/')[2]);
    jobs = jobs.map((job) => job.id === id ? { ...job, status: body.status } : job);
    writeDemo('tt_demo_jobs', jobs);
    return demoResponse(clone(jobs.find((job) => job.id === id)));
  }
  if (/^\/jobs\/[^/]+$/.test(url) && method === 'delete') {
    const id = Number(url.split('/').pop());
    jobs = jobs.filter((job) => job.id !== id);
    writeDemo('tt_demo_jobs', jobs);
    return demoResponse({ success: true });
  }

  if (url === '/applications' && method === 'get') {
    const filtered = params.candidateId
      ? applications.filter((application) => String(application.candidateId) === String(params.candidateId))
      : applications;
    return demoResponse(clone(filtered));
  }
  if (url === '/applications/exists' && method === 'get') {
    const applied = applications.some((application) =>
      String(application.candidateId) === String(params.candidateId) &&
      String(application.jobId) === String(params.jobId)
    );
    return demoResponse({ applied });
  }
  if (url === '/applications' && method === 'post') {
    const created = {
      ...body,
      id: Math.max(100, ...applications.map((application) => application.id)) + 1,
      candidateId: String(body.candidateId),
      stage: 'Applied',
      appliedOn: new Date().toISOString().slice(0, 10),
      updatedOn: new Date().toISOString().slice(0, 10)
    };
    applications.push(created);
    writeDemo('tt_demo_applications', applications);
    return demoResponse(clone(created));
  }
  if (/^\/applications\/[^/]+\/stage$/.test(url) && method === 'patch') {
    const id = Number(url.split('/')[2]);
    applications = applications.map((application) =>
      application.id === id ? { ...application, stage: body.stage, updatedOn: new Date().toISOString().slice(0, 10) } : application
    );
    writeDemo('tt_demo_applications', applications);
    return demoResponse(clone(applications.find((application) => application.id === id)));
  }
  if (/^\/applications\/[^/]+\/history$/.test(url) && method === 'get') {
    return demoResponse([
      { id: 1, stage: 'Applied', changedAt: '2026-12-19T09:30:00', changedBy: 'TalentTrail System' },
      { id: 2, stage: 'Screening', changedAt: '2026-12-21T14:15:00', changedBy: 'Sarah Jenkins' }
    ]);
  }
  if (url === '/stage-history' && method === 'get') {
    return demoResponse([]);
  }

  if (url === '/interviews' && method === 'get') {
    const filtered = params.applicationId
      ? interviews.filter((interview) => String(interview.applicationId) === String(params.applicationId))
      : params.interviewerId
        ? interviews.filter((interview) => String(interview.interviewerId) === String(params.interviewerId))
        : interviews;
    return demoResponse(clone(filtered));
  }
  if (url === '/interviews' && method === 'post') {
    const created = { ...body, id: Math.max(200, ...interviews.map((interview) => interview.id)) + 1, status: body.status || 'scheduled' };
    const application = applications.find((item) => item.id === Number(body.applicationId));
    if (application) created.candidateName = application.candidateName;
    interviews.push(created);
    writeDemo('tt_demo_interviews', interviews);
    return demoResponse(clone(created));
  }
  if (/^\/interviews\/[^/]+/.test(url) && method === 'patch') {
    const id = Number(url.split('/')[2]);
    interviews = interviews.map((interview) => interview.id === id ? { ...interview, ...body } : interview);
    writeDemo('tt_demo_interviews', interviews);
    return demoResponse(clone(interviews.find((interview) => interview.id === id)));
  }

  if (url === '/scorecards' && method === 'get') {
    const filtered = params.applicationId
      ? scorecards.filter((scorecard) => String(scorecard.applicationId) === String(params.applicationId))
      : params.interviewerId
        ? scorecards.filter((scorecard) => String(scorecard.interviewerId) === String(params.interviewerId))
        : scorecards;
    return demoResponse(clone(filtered));
  }
  if (url === '/scorecards' && method === 'post') {
    const created = { ...body, id: Math.max(300, ...scorecards.map((scorecard) => scorecard.id)) + 1 };
    scorecards.push(created);
    writeDemo('tt_demo_scorecards', scorecards);
    return demoResponse(clone(created));
  }

  if (url === '/users/interviewers' && method === 'get') return demoResponse(clone(demoInterviewers));
  if (url === '/users' && method === 'get') return demoResponse(clone(demoInterviewers));
  if (url === '/analytics/summary' && method === 'get') {
    return demoResponse({
      openJobs: jobs.filter((job) => job.status === 'open').length,
      totalApplications: applications.length,
      interviewsScheduled: interviews.length,
      offersExtended: applications.filter((application) => application.stage === 'Offer').length
    });
  }
  if (url === '/auth/login' && method === 'post') {
    const presets = [
      { id: 1, name: 'Sarah Jenkins', email: 'hr@talenttrail.com', role: 'hr', title: 'Lead Technical Recruiter' },
      { id: 2, name: 'Ravi Kumar', email: 'ravi@developer.com', role: 'candidate', title: 'Frontend Engineer' },
      { id: 4, name: 'David Chen', email: 'david.lead@talenttrail.com', role: 'interviewer', title: 'Staff Software Engineer / Tech Lead' },
      { id: 5, name: 'Elena Rostova', email: 'admin@talenttrail.com', role: 'admin', title: 'VP of Engineering & Operations' }
    ];
    return demoResponse(clone(presets.find((user) => user.email.toLowerCase() === String(body.email || '').toLowerCase()) || presets[1]));
  }
  if (url === '/auth/register' && method === 'post') {
    return demoResponse(clone({ id: 7, name: body.name, email: body.email, phone: body.phone, title: body.title || 'Candidate', role: 'candidate' }));
  }

  return demoResponse({ success: true });
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.VITE_DEMO_MODE !== 'false') {
      return Promise.resolve(handleDemoRequest(error.config || {}));
    }
    const serverMsg = error.response?.data?.message;
    console.error('Spring Boot API Error:', serverMsg || error.message);
    if (serverMsg) {
      return Promise.reject(new Error(serverMsg));
    }
    return Promise.reject(error);
  }
);

export default api;
