import React from 'react';
import { ToolType, Theme } from '../constants';
import { FeatureBrainstorm } from './tools/FeatureBrainstorm';
import { UserPersona } from './tools/UserPersona';
import { EmpathyMap } from './tools/EmpathyMap';
import { ProductResearch } from './tools/ProductResearch';
import { InformationArchitecture } from './tools/InformationArchitecture';
import { SurveyQuestions } from './tools/SurveyQuestions';
import { UserFlow } from './tools/UserFlow';
import { Sitemap } from './tools/Sitemap';
import { UserJourneyMap } from './tools/UserJourneyMap';

interface DeliverableRendererProps {
  toolId: ToolType;
  data: any;
  theme: Theme;
}

export const DeliverableRenderer: React.FC<DeliverableRendererProps> = ({ toolId, data, theme }) => {
  switch (toolId) {
    case 'FEATURE_BRAINSTORM':
      return <FeatureBrainstorm data={data} theme={theme} />;
    case 'USER_PERSONA':
      return <UserPersona data={data} theme={theme} />;
    case 'EMPATHY_MAP':
      return <EmpathyMap data={data} theme={theme} />;
    case 'PRODUCT_RESEARCH':
      return <ProductResearch data={data} theme={theme} />;
    case 'INFORMATION_ARCHITECTURE':
      return <InformationArchitecture data={data} theme={theme} />;
    case 'SURVEY_QUESTIONS':
      return <SurveyQuestions data={data} theme={theme} />;
    case 'USER_FLOW':
      return <UserFlow data={data} theme={theme} />;
    case 'SITEMAP':
      return <Sitemap data={data} theme={theme} />;
    case 'USER_JOURNEY_MAP':
      return <UserJourneyMap data={data} theme={theme} />;
    default:
      return (
        <div className="p-8 bg-red-50 text-red-600 rounded-xl">
          Unknown tool type: {toolId}
        </div>
      );
  }
};
