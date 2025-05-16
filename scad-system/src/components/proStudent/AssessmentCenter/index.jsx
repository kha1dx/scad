import React, { useState } from "react";
import styled from "styled-components";
import { Card } from "../../../styles/components/Card";
import { fadeIn } from "../../../styles/components/common/animations";

// Add a styled component for fixed-height title
const AssessmentTitle = styled.h3`
  height: 30px; // Fixed height for all titles
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center; // Center title vertically in the fixed space
`;

// Styled component for fixed-height description
const AssessmentDescription = styled.p`
  height: 60px; // Fixed height for all descriptions
  overflow: hidden;
  margin-bottom: 1rem;
  color: rgba(255, 255, 255, 0.7);
`;

// Modify the AssessmentCard component to have a fixed height
const AssessmentCard = styled(Card)`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(99, 102, 241, 0.2);
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  height: 250px; // Set a fixed height for all cards
  box-sizing: border-box; // Include padding in the height calculation

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(99, 102, 241, 0.4);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  }

  button {
    margin-top: auto; // This will push the button to the bottom
  }
`;

// Also let's make sure the grid items are all the same height
const AssessmentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  // Ensure grid items maintain the same height
  & > * {
    height: 100%;
  }
`;

// Add a wrapper for consistent card content layout
const CardContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

// Adjust the button to be consistently positioned
const StyledButton = styled.button`
  margin-top: auto;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 6px;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.9),
    rgba(79, 70, 229, 0.9)
  );
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 1),
      rgba(79, 70, 229, 1)
    );
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  }
`;

// Update the component to use our fixed-height title and description
const AssessmentCenter = () => {
  // Rest of the component code

  return (
    <div>
      {/* Render assessment cards */}
      <AssessmentGrid>
        {assessments.map((assessment) => (
          <AssessmentCard key={assessment.id}>
            <CardContentWrapper>
              <AssessmentTitle>{assessment.title}</AssessmentTitle>
              <AssessmentDescription>
                {assessment.description}
              </AssessmentDescription>
              <StyledButton onClick={() => startAssessment(assessment)}>
                {assessment.status === "completed"
                  ? "Retake Assessment"
                  : "Start Assessment"}
              </StyledButton>
            </CardContentWrapper>
          </AssessmentCard>
        ))}
      </AssessmentGrid>
    </div>
  );
};

export default AssessmentCenter;
