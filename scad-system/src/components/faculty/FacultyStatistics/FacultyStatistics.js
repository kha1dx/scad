import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaGraduationCap, FaBriefcase, FaClipboardCheck, FaUsers } from 'react-icons/fa';
import Chart from 'chart.js/auto';

// Styled components
const StatisticsContainer = styled.div`
  padding: 2rem;
  background: rgba(15, 23, 42, 0.3);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  color: white;
`;

const Title = styled.h3`
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 1.5rem;
  font-weight: 500;
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const StatisticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatisticsCard = styled.div`
  padding: 1.5rem;
  background: rgba(15, 23, 42, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    border-color: rgba(99, 102, 241, 0.4);
  }
`;

const IconContainer = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: rgba(99, 102, 241, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  
  svg {
    font-size: 1.8rem;
    color: rgba(99, 102, 241, 0.9);
  }
`;

const StatValue = styled.h2`
  font-size: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0.5rem 0;
  font-weight: 600;
`;

const StatLabel = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
`;

const ChartsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const ChartContainer = styled.div`
  padding: 1.5rem;
  background: rgba(15, 23, 42, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  height: 350px;
  position: relative;
`;

const ChartTitle = styled.h4`
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
  font-weight: 500;
  text-align: center;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.button`
  padding: 0.75rem 1.5rem;
  background: ${props => props.active ? 'rgba(99, 102, 241, 0.2)' : 'transparent'};
  color: ${props => props.active ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.6)'};
  border: none;
  border-bottom: 2px solid ${props => props.active ? 'rgba(99, 102, 241, 0.8)' : 'transparent'};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: rgba(99, 102, 241, 0.1);
    color: rgba(255, 255, 255, 0.8);
  }
`;

const FacultyStatistics = () => {
  const [activeTab, setActiveTab] = useState('department');
  const [charts, setCharts] = useState({
    internshipTypeChart: null,
    reportStatusChart: null,
    studentPerformanceChart: null,
    industryDistributionChart: null
  });
  
  // Mock statistics data
  const stats = {
    students: 156,
    activeInterns: 72,
    completedInternships: 48,
    acceptedReports: 43
  };
  
  // Initialize and update charts
  useEffect(() => {
    // Cleanup previous charts to prevent memory leaks
    Object.values(charts).forEach(chart => {
      if (chart) chart.destroy();
    });
    
    // Create new charts only if the DOM elements exist
    const newCharts = {};
    
    // Helper function to safely create a chart
    const createChart = (elementId, config) => {
      const element = document.getElementById(elementId);
      if (!element) return null;
      
      try {
        // Check if there's already a chart instance attached to this canvas
        const existingChart = Chart.getChart(element);
        if (existingChart) {
          existingChart.destroy();
        }
        
        return new Chart(element, config);
      } catch (error) {
        console.error(`Error creating chart for ${elementId}:`, error);
        return null;
      }
    };
    
    // Only create charts for the active tab
    if (activeTab === 'department') {
      // Internship Type Chart
      newCharts.internshipTypeChart = createChart('internshipTypeChart', {
        type: 'doughnut',
        data: {
          labels: ['Paid', 'Unpaid', 'Scholarship-based'],
          datasets: [{
            data: [58, 32, 10],
            backgroundColor: [
              'rgba(99, 102, 241, 0.8)',
              'rgba(239, 68, 68, 0.8)',
              'rgba(245, 158, 11, 0.8)'
            ],
            borderColor: [
              'rgba(99, 102, 241, 1)',
              'rgba(239, 68, 68, 1)',
              'rgba(245, 158, 11, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          }
        }
      });
      
      // Report Status Chart
      newCharts.reportStatusChart = createChart('reportStatusChart', {
        type: 'bar',
        data: {
          labels: ['Submitted', 'Reviewed', 'Accepted', 'Rejected', 'Needs Revision'],
          datasets: [{
            label: 'Report Count',
            data: [65, 59, 43, 12, 14],
            backgroundColor: 'rgba(99, 102, 241, 0.6)',
            borderColor: 'rgba(99, 102, 241, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            },
            x: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          },
          plugins: {
            legend: {
              labels: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          }
        }
      });
    } else if (activeTab === 'performance') {
      // Student Performance Chart
      newCharts.studentPerformanceChart = createChart('studentPerformanceChart', {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Technical Skills',
            data: [7.5, 7.8, 8.0, 8.2, 8.4, 8.5],
            borderColor: 'rgba(99, 102, 241, 1)',
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            tension: 0.3,
            fill: true
          }, {
            label: 'Soft Skills',
            data: [7.0, 7.2, 7.5, 7.7, 7.9, 8.1],
            borderColor: 'rgba(16, 185, 129, 1)',
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            tension: 0.3,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: false,
              min: 6,
              max: 10,
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            },
            x: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          },
          plugins: {
            legend: {
              labels: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          }
        }
      });
      
      // Industry Distribution Chart
      newCharts.industryDistributionChart = createChart('industryDistributionChart', {
        type: 'pie',
        data: {
          labels: ['Technology', 'Finance', 'Healthcare', 'Education', 'Manufacturing', 'Other'],
          datasets: [{
            data: [35, 20, 15, 12, 8, 10],
            backgroundColor: [
              'rgba(99, 102, 241, 0.8)',
              'rgba(16, 185, 129, 0.8)',
              'rgba(239, 68, 68, 0.8)',
              'rgba(245, 158, 11, 0.8)',
              'rgba(107, 114, 128, 0.8)',
              'rgba(124, 58, 237, 0.8)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: 'rgba(255, 255, 255, 0.7)'
              }
            }
          }
        }
      });
    }
    
    // Update charts state
    setCharts(prevCharts => ({
      ...prevCharts,
      ...newCharts
    }));
    
    // Cleanup function
    return () => {
      Object.values(newCharts).forEach(chart => {
        if (chart) chart.destroy();
      });
    };
  }, [activeTab, charts]);

  
  // Render different tabs
  const renderTabContent = () => {
    switch (activeTab) {
      case 'department':
        return (
          <>
            <StatisticsGrid>
              <StatisticsCard>
                <IconContainer>
                  <FaGraduationCap />
                </IconContainer>
                <StatValue>{stats.students}</StatValue>
                <StatLabel>Department Students</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <IconContainer>
                  <FaBriefcase />
                </IconContainer>
                <StatValue>{stats.activeInterns}</StatValue>
                <StatLabel>Active Interns</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <IconContainer>
                  <FaClipboardCheck />
                </IconContainer>
                <StatValue>{stats.completedInternships}</StatValue>
                <StatLabel>Completed Internships</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <IconContainer>
                  <FaUsers />
                </IconContainer>
                <StatValue>{stats.acceptedReports}</StatValue>
                <StatLabel>Accepted Reports</StatLabel>
              </StatisticsCard>
            </StatisticsGrid>
            
            <ChartsRow>
              <ChartContainer>
                <ChartTitle>Internship Type Distribution</ChartTitle>
                <canvas id="internshipTypeChart"></canvas>
              </ChartContainer>
              
              <ChartContainer>
                <ChartTitle>Report Status</ChartTitle>
                <canvas id="reportStatusChart"></canvas>
              </ChartContainer>
            </ChartsRow>
          </>
        );
        
      case 'performance':
        return (
          <>
            <ChartsRow>
              <ChartContainer>
                <ChartTitle>Student Performance Trend</ChartTitle>
                <canvas id="studentPerformanceChart"></canvas>
              </ChartContainer>
              
              <ChartContainer>
                <ChartTitle>Industry Distribution</ChartTitle>
                <canvas id="industryDistributionChart"></canvas>
              </ChartContainer>
            </ChartsRow>
            
            <StatisticsGrid>
              <StatisticsCard>
                <StatValue>8.2</StatValue>
                <StatLabel>Average Technical Skills Rating</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <StatValue>7.9</StatValue>
                <StatLabel>Average Soft Skills Rating</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <StatValue>42%</StatValue>
                <StatLabel>Students Receiving Job Offers</StatLabel>
              </StatisticsCard>
              
              <StatisticsCard>
                <StatValue>3.5</StatValue>
                <StatLabel>Average Internship Duration (months)</StatLabel>
              </StatisticsCard>
            </StatisticsGrid>
          </>
        );
        
      default:
        return null;
    }
  };

  return (
    <StatisticsContainer>
      <Title>Faculty Statistics Dashboard</Title>
      <Description>
        Comprehensive statistics on department internship performance, student outcomes, 
        and report statuses. Use these insights for department planning and student guidance.
      </Description>
      
      <TabContainer>
        <Tab 
          active={activeTab === 'department'} 
          onClick={() => setActiveTab('department')}
        >
          Department Overview
        </Tab>
        
        <Tab 
          active={activeTab === 'performance'} 
          onClick={() => setActiveTab('performance')}
        >
          Performance Metrics
        </Tab>
      </TabContainer>
      
      {renderTabContent()}
    </StatisticsContainer>
  );
};

export default FacultyStatistics;
