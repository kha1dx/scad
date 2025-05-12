import React, { useState } from 'react';
import styled from 'styled-components';
import { FaDownload, FaFileAlt, FaChartBar, FaUser } from 'react-icons/fa';
import { jsPDF } from "jspdf";

// Styled components
const DownloadContainer = styled.div`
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

const DownloadGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const DownloadCard = styled.div`
  padding: 1.5rem;
  background: rgba(15, 23, 42, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    border-color: rgba(99, 102, 241, 0.4);
  }
`;

const CardIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 10px;
  background: rgba(99, 102, 241, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  
  svg {
    font-size: 1.5rem;
    color: rgba(99, 102, 241, 0.9);
  }
`;

const CardTitle = styled.h4`
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 0.75rem;
  font-weight: 500;
`;

const CardDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  line-height: 1.5;
`;

const CardButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.8) 0%, rgba(79, 82, 193, 0.9) 100%);
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  svg {
    font-size: 1rem;
  }
`;

const FacultyDownloadCenter = () => {
  // Mock data for report generation
  const departmentData = {
    name: "Computer Science",
    facultyMember: "Dr. Mohammed Ahmed",
    students: 156,
    activeInterns: 72,
    completedInterns: 48,
    pendingApplications: 36,
    topCompanies: ["Google", "Microsoft", "Amazon", "IBM", "Oracle"],
    topMajors: ["Computer Science", "Information Systems", "Computer Engineering"],
    reportDate: new Date().toLocaleDateString()
  };
  
  // Generate department performance report
  const generateDepartmentReport = () => {
    const doc = new jsPDF();
    
    // Add header
    doc.setFontSize(22);
    doc.setTextColor(41, 121, 255);
    doc.text("Department Performance Report", 105, 20, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(80, 80, 80);
    doc.text(`Generated on: ${departmentData.reportDate}`, 105, 30, { align: "center" });
    doc.text(`Department: ${departmentData.name}`, 105, 40, { align: "center" });
    doc.text(`Faculty: ${departmentData.facultyMember}`, 105, 50, { align: "center" });
    
    // Add content
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Internship Statistics", 20, 70);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Students: ${departmentData.students}`, 20, 85);
    doc.text(`Active Interns: ${departmentData.activeInterns} (${Math.round(departmentData.activeInterns / departmentData.students * 100)}%)`, 20, 95);
    doc.text(`Completed Internships: ${departmentData.completedInterns} (${Math.round(departmentData.completedInterns / departmentData.students * 100)}%)`, 20, 105);
    doc.text(`Pending Applications: ${departmentData.pendingApplications} (${Math.round(departmentData.pendingApplications / departmentData.students * 100)}%)`, 20, 115);
    
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Top Companies", 20, 135);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    departmentData.topCompanies.forEach((company, index) => {
      doc.text(`${index + 1}. ${company}`, 25, 150 + (index * 10));
    });
    
    // Save the PDF
    doc.save("department_performance_report.pdf");
  };
  
  // Generate student internship report
  const generateStudentReport = () => {
    const doc = new jsPDF();
    
    // Add header
    doc.setFontSize(22);
    doc.setTextColor(41, 121, 255);
    doc.text("Student Internship Report", 105, 20, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(80, 80, 80);
    doc.text(`Generated on: ${departmentData.reportDate}`, 105, 30, { align: "center" });
    doc.text(`Department: ${departmentData.name}`, 105, 40, { align: "center" });
    
    // Add content
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Internship Performance", 20, 70);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Student Performance Metrics:", 20, 85);
    doc.text("- Average Internship Duration: 3.5 months", 25, 95);
    doc.text("- Students with Excellent Performance: 68%", 25, 105);
    doc.text("- Students Receiving Job Offers: 42%", 25, 115);
    doc.text("- Average Technical Skills Rating: 8.2/10", 25, 125);
    doc.text("- Average Soft Skills Rating: 7.9/10", 25, 135);
    
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Areas for Curriculum Improvement", 20, 155);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("1. Advanced Database Systems", 25, 170);
    doc.text("2. Cloud Infrastructure", 25, 180);
    doc.text("3. Software Testing Methodologies", 25, 190);
    doc.text("4. Technical Documentation", 25, 200);
    
    // Save the PDF
    doc.save("student_internship_report.pdf");
  };
  
  // Generate internship trends report
  const generateTrendsReport = () => {
    const doc = new jsPDF();
    
    // Add header
    doc.setFontSize(22);
    doc.setTextColor(41, 121, 255);
    doc.text("Internship Trends Analysis", 105, 20, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(80, 80, 80);
    doc.text(`Generated on: ${departmentData.reportDate}`, 105, 30, { align: "center" });
    doc.text(`Department: ${departmentData.name}`, 105, 40, { align: "center" });
    
    // Add content
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Emerging Internship Fields", 20, 70);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("1. Artificial Intelligence & Machine Learning", 25, 85);
    doc.text("2. Cybersecurity", 25, 95);
    doc.text("3. Cloud Services", 25, 105);
    doc.text("4. Data Analytics", 25, 115);
    
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Most Demanded Skills", 20, 135);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("1. Python Programming", 25, 150);
    doc.text("2. Cloud Platforms (AWS, Azure, GCP)", 25, 160);
    doc.text("3. Data Analysis (SQL, Pandas)", 25, 170);
    doc.text("4. Web Development (React, Node.js)", 25, 180);
    doc.text("5. Agile Methodologies", 25, 190);
    
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Salary Trends", 20, 210);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("- Average Internship Stipend: 6,500 EGP/month", 25, 225);
    doc.text("- Highest Paying Field: Data Science (9,000 EGP/month)", 25, 235);
    doc.text("- Lowest Paying Field: Marketing (4,000 EGP/month)", 25, 245);
    
    // Save the PDF
    doc.save("internship_trends_report.pdf");
  };
  
  // Generate faculty review report
  const generateFacultyReviewReport = () => {
    const doc = new jsPDF();
    
    // Add header
    doc.setFontSize(22);
    doc.setTextColor(41, 121, 255);
    doc.text("Faculty Review Report", 105, 20, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(80, 80, 80);
    doc.text(`Generated on: ${departmentData.reportDate}`, 105, 30, { align: "center" });
    doc.text(`Department: ${departmentData.name}`, 105, 40, { align: "center" });
    doc.text(`Faculty: ${departmentData.facultyMember}`, 105, 50, { align: "center" });
    
    // Add content
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Report Review Statistics", 20, 70);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Total Reports Reviewed: 52", 20, 85);
    doc.text("Accepted Reports: 43 (83%)", 20, 95);
    doc.text("Rejected Reports: 6 (11%)", 20, 105);
    doc.text("Flagged Reports: 3 (6%)", 20, 115);
    doc.text("Average Review Time: 1.3 days", 20, 125);
    doc.text("Pending Reviews: 7", 20, 135);
    
    doc.setFontSize(16);
    doc.setTextColor(41, 121, 255);
    doc.text("Common Rejection Reasons", 20, 155);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("1. Insufficient technical detail", 25, 170);
    doc.text("2. Inadequate learning reflection", 25, 180);
    doc.text("3. Missing supervisor evaluation", 25, 190);
    doc.text("4. Incomplete documentation", 25, 200);
    
    // Save the PDF
    doc.save("faculty_review_report.pdf");
  };

  return (
    <DownloadContainer>
      <Title>Faculty Download Center</Title>
      <Description>
        Generate and download various PDF reports for department analysis, student performance,
        internship trends, and faculty review activity. These reports can be used for department
        meetings, curriculum planning, and academic reporting.
      </Description>
      
      <DownloadGrid>
        <DownloadCard>
          <CardIcon>
            <FaChartBar />
          </CardIcon>
          <CardTitle>Department Performance</CardTitle>
          <CardDescription>
            Comprehensive report on department internship statistics, including student participation rates,
            top companies, and overall performance metrics.
          </CardDescription>
          <CardButton onClick={generateDepartmentReport}>
            <FaDownload /> Download Report
          </CardButton>
        </DownloadCard>
        
        <DownloadCard>
          <CardIcon>
            <FaUser />
          </CardIcon>
          <CardTitle>Student Internship Summary</CardTitle>
          <CardDescription>
            Detailed analysis of student internship performance, including skills development,
            job offers, and areas for curriculum improvement.
          </CardDescription>
          <CardButton onClick={generateStudentReport}>
            <FaDownload /> Download Report
          </CardButton>
        </DownloadCard>
        
        <DownloadCard>
          <CardIcon>
            <FaChartBar />
          </CardIcon>
          <CardTitle>Internship Trends Analysis</CardTitle>
          <CardDescription>
            In-depth analysis of emerging internship fields, most demanded skills,
            and salary trends across different industries.
          </CardDescription>
          <CardButton onClick={generateTrendsReport}>
            <FaDownload /> Download Report
          </CardButton>
        </DownloadCard>
        
        <DownloadCard>
          <CardIcon>
            <FaFileAlt />
          </CardIcon>
          <CardTitle>Faculty Review Activity</CardTitle>
          <CardDescription>
            Summary of faculty review activity, including reports reviewed, acceptance rates,
            rejection reasons, and average review time.
          </CardDescription>
          <CardButton onClick={generateFacultyReviewReport}>
            <FaDownload /> Download Report
          </CardButton>
        </DownloadCard>
      </DownloadGrid>
    </DownloadContainer>
  );
};

export default FacultyDownloadCenter;
