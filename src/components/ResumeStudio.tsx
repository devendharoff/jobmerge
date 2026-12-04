import React from 'react';
import EnhancvJobMergeStudio, { EnhancvJobMergeStudioProps } from './resume-studio/EnhancvJobMergeStudio';

export type ResumeStudioProps = EnhancvJobMergeStudioProps;

export interface ResumePageSettings {
  paperSize: 'A4' | 'LETTER';
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  bodyFontSize: number;
  paginationMode: 'prefer-one-page' | 'two-page' | 'unrestricted';
}

export const DEFAULT_PAGE_SETTINGS: ResumePageSettings = {
  paperSize: 'A4',
  margins: {
    top: 0.6,
    right: 0.6,
    bottom: 0.6,
    left: 0.6
  },
  bodyFontSize: 10.5,
  paginationMode: 'prefer-one-page'
};

export function getPaperDimensions(paperSize: 'A4' | 'LETTER') {
  if (paperSize === 'LETTER') {
    return {
      widthPx: 816,
      heightPx: 1056,
      widthMm: 215.9,
      heightMm: 279.4
    };
  }
  return {
    widthPx: 794,
    heightPx: 1123,
    widthMm: 210,
    heightMm: 297
  };
}

export function getMarginsInPx(margins: ResumePageSettings['margins']) {
  return {
    top: margins.top * 72,
    right: margins.right * 72,
    bottom: margins.bottom * 72,
    left: margins.left * 72
  };
}

export default function ResumeStudio(props: ResumeStudioProps) {
  return <EnhancvJobMergeStudio {...props} />;
}
