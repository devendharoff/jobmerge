import React from 'react';
import ResumeStudio, { ResumeStudioProps } from './ResumeStudio';

export interface JobStudioProps extends ResumeStudioProps {}

export default function JobStudio(props: JobStudioProps) {
  return <ResumeStudio {...props} />;
}
