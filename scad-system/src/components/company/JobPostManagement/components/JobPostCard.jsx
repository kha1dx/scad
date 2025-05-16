import React from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaMoneyBillWave, FaUsers } from 'react-icons/fa';
import { 
  MdVisibility, 
  MdModeEdit, 
  MdDelete 
} from 'react-icons/md';
import {
  JobPostCard as Card,
  JobPostHeader,
  JobPostTitle,
  StatusBadge,
  JobPostDetails,
  SkillsContainer,
  SkillTag,
  JobPostDescription,
  JobPostFooter,
  ApplicationCount,
  ActionButtons,
  IconButton
} from '../../../../styles/components/JobPostManagement';

const JobPostCard = ({ 
  post, 
  getStatusDisplay, 
  onEdit,
  onDelete,
  onViewApplications
}) => {
  const statusInfo = getStatusDisplay(post.status);
  
  return (
    <Card>
      <JobPostHeader>
        <JobPostTitle>{post.title}</JobPostTitle>
        <StatusBadge 
          bgColor={statusInfo.color}
          textColor={statusInfo.textColor || 'white'}
        >
          {statusInfo.text}
        </StatusBadge>
      </JobPostHeader>
      
      <JobPostDetails>
        <p>
          <FaCalendarAlt /> 
          <span>Duration: {post.duration}</span>
        </p>
        <p>
          <FaMapMarkerAlt />
          <span>Location: {post.location}</span>
        </p>
        <p>
          <FaMoneyBillWave />
          <span>{post.paid ? `Paid: ${post.salary}` : 'Unpaid'}</span>
        </p>
      </JobPostDetails>
      
      <SkillsContainer>
        {post.skills.map((skill, index) => (
          <SkillTag key={index}>{skill}</SkillTag>
        ))}
      </SkillsContainer>
      
      <JobPostDescription>
        {post.description.length > 100 
          ? `${post.description.substring(0, 100)}...` 
          : post.description}
      </JobPostDescription>
      
      <JobPostFooter>
        <ApplicationCount>
          <FaUsers />
          <span>{post.applications} applications</span>
        </ApplicationCount>
        
        <ActionButtons>
          <IconButton
            onClick={() => onViewApplications(post)}
            title="View Applications"
            className="view-btn"
          >
            <MdVisibility size={18} />
          </IconButton>
          <IconButton
            onClick={() => onEdit(post)}
            title="Edit Job Post"
            className="edit-btn"
          >
            <MdModeEdit size={18} />
          </IconButton>
          <IconButton
            onClick={() => onDelete(post.id)}
            danger
            title="Delete Job Post (requires confirmation)"
            className="delete-btn"
          >
            <MdDelete size={18} />
          </IconButton>
        </ActionButtons>
      </JobPostFooter>
    </Card>
  );
};

export default JobPostCard;
