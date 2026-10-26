import React from 'react';
import ResumeStudio, { ResumeStudioProps } from './ResumeStudio';

export type TemplateId = string;

export interface ResumeBuilderProps extends ResumeStudioProps {}

export default function ResumeBuilder(props: ResumeBuilderProps) {
  return <ResumeStudio {...props} />;
}
