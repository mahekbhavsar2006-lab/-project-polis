import { createContext, useContext, useState, useEffect } from 'react';

const IssueContext = createContext();

export const useIssues = () => {
  const context = useContext(IssueContext);
  if (!context) {
    throw new Error('useIssues must be used within an IssueProvider');
  }
  return context;
};

export const IssueProvider = ({ children }) => {
  const [issues, setIssues] = useState(() => {
    const saved = localStorage.getItem('polis_v2_issues');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse issues:', e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('polis_v2_issues', JSON.stringify(issues));
  }, [issues]);

  const addIssue = (issue) => {
    const newIssue = {
      ...issue,
      id: Date.now().toString(),
      status: 'new',
      votes: 0,
      createdAt: new Date().toISOString()
    };
    setIssues((prev) => [...prev, newIssue]);
  };

  const updateIssueStatus = (id, newStatus) => {
    setIssues((prev) => 
      prev.map((issue) => 
        issue.id === id ? { ...issue, status: newStatus } : issue
      )
    );
  };

  const upvoteIssue = (id) => {
    setIssues((prev) => 
      prev.map((issue) => 
        issue.id === id ? { ...issue, votes: issue.votes + 1 } : issue
      )
    );
  };

  const totalIssues = issues.length;
  const resolvedIssues = issues.filter(i => i.status === 'resolved').length;
  const resolutionRate = totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0;
  
  // Calculate top category
  const categoryCounts = issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {});
  
  let topCategory = 'N/A';
  let maxCount = 0;
  for (const [cat, count] of Object.entries(categoryCounts)) {
    if (count > maxCount) {
      maxCount = count;
      topCategory = cat;
    }
  }

  const value = {
    issues,
    addIssue,
    updateIssueStatus,
    upvoteIssue,
    stats: {
      totalIssues,
      resolutionRate,
      topCategory
    }
  };

  return (
    <IssueContext.Provider value={value}>
      {children}
    </IssueContext.Provider>
  );
};
