'use client';

import React, { use } from 'react';
import dynamic from 'next/dynamic';

const View_accountant_portfolio_landing_page_dymas = dynamic(() => import('./views/View_accountant_portfolio_landing_page_dymas'), { ssr: false });
const View_architect_portfolio_landing_page_areesh = dynamic(() => import('./views/View_architect_portfolio_landing_page_areesh'), { ssr: false });
const View_brand_marketing_designer_landing_page_miles = dynamic(() => import('./views/View_brand_marketing_designer_landing_page_miles'), { ssr: false });
const View_copywriter_portfolio_landing_page_rodney = dynamic(() => import('./views/View_copywriter_portfolio_landing_page_rodney'), { ssr: false });
const View_finance_advisor_portfolio_landing_page_arcfield = dynamic(() => import('./views/View_finance_advisor_portfolio_landing_page_arcfield'), { ssr: false });
const View_lawyer_portfolio_landing_page_alex = dynamic(() => import('./views/View_lawyer_portfolio_landing_page_alex'), { ssr: false });
const View_motion_artist_portfolio_landing_page_matteo = dynamic(() => import('./views/View_motion_artist_portfolio_landing_page_matteo'), { ssr: false });
const View_no_code_developer_portfolio_bolt = dynamic(() => import('./views/View_no_code_developer_portfolio_bolt'), { ssr: false });
const View_personal_yoga_trainer_portfolio_patrick = dynamic(() => import('./views/View_personal_yoga_trainer_portfolio_patrick'), { ssr: false });
const View_photography_portfolio_landing_page_capture = dynamic(() => import('./views/View_photography_portfolio_landing_page_capture'), { ssr: false });
const View_real_estate_agent_personal_website_anderson = dynamic(() => import('./views/View_real_estate_agent_personal_website_anderson'), { ssr: false });
const View_smm_portfolio_benjamen = dynamic(() => import('./views/View_smm_portfolio_benjamen'), { ssr: false });
const View_ugc_creator_portfolio_landing_page_jake = dynamic(() => import('./views/View_ugc_creator_portfolio_landing_page_jake'), { ssr: false });
const View_uiux_designer_portfolio_mathew = dynamic(() => import('./views/View_uiux_designer_portfolio_mathew'), { ssr: false });
const View_video_editor_portfolio_website_kinetix = dynamic(() => import('./views/View_video_editor_portfolio_website_kinetix'), { ssr: false });
const View_videography_portfolio_landing_page_brooks = dynamic(() => import('./views/View_videography_portfolio_landing_page_brooks'), { ssr: false });
const View_writer_portfolio_landing_page_elias_ward = dynamic(() => import('./views/View_writer_portfolio_landing_page_elias_ward'), { ssr: false });
const View_ai_designer_portfolio_vortex_studio = dynamic(() => import('./views/View_ai_designer_portfolio_vortex_studio'), { ssr: false });
const View_portfolio_cosmic = dynamic(() => import('./views/View_portfolio_cosmic'), { ssr: false });
const View_3d_creator_portfolio_jack = dynamic(() => import('./views/View_3d_creator_portfolio_jack'), { ssr: false });
const View_devendhar_portfolio_animated = dynamic(() => import('./views/View_devendhar_portfolio_animated'), { ssr: false });
const View_devendhar_portfolio_cinematic = dynamic(() => import('./views/View_devendhar_portfolio_cinematic'), { ssr: false });
const View_devendhar_portfolio_minimal = dynamic(() => import('./views/View_devendhar_portfolio_minimal'), { ssr: false });
const View_devendhar_portfolio_3d = dynamic(() => import('./views/View_devendhar_portfolio_3d'), { ssr: false });
const View_maatoori_akshit_portfolio = dynamic(() => import('./views/View_maatoori_akshit_portfolio'), { ssr: false });
const View_video_portfolio = dynamic(() => import('./views/View_video_portfolio'), { ssr: false });
const View_brand_strategy_and_identity_landing_page_luma = dynamic(() => import('./views/View_brand_strategy_and_identity_landing_page_luma'), { ssr: false });
const View_personal_gym_trainer_landing_page_morrison = dynamic(() => import('./views/View_personal_gym_trainer_landing_page_morrison'), { ssr: false });
const View_longevity_wellness_landing_page_olea = dynamic(() => import('./views/View_longevity_wellness_landing_page_olea'), { ssr: false });
const View_video_photography_agency_landing_page = dynamic(() => import('./views/View_video_photography_agency_landing_page'), { ssr: false });
const View_life_coach_landing_page_kane = dynamic(() => import('./views/View_life_coach_landing_page_kane'), { ssr: false });
const View_digital_agency_landing_page_peredi = dynamic(() => import('./views/View_digital_agency_landing_page_peredi'), { ssr: false });
const View_honey_growth_portfolio = dynamic(() => import('./views/View_honey_growth_portfolio'), { ssr: false });
const View_finethought_creative_technologist = dynamic(() => import('./views/View_finethought_creative_technologist'), { ssr: false });
const View_inacio_nakiti_portfolio = dynamic(() => import('./views/View_inacio_nakiti_portfolio'), { ssr: false });

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
}

export default function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = use(params);

  switch (slug) {
    case 'accountant-portfolio-landing-page-dymas':
      return <View_accountant_portfolio_landing_page_dymas />;
    case 'architect-portfolio-landing-page-areesh':
      return <View_architect_portfolio_landing_page_areesh />;
    case 'brand-marketing-designer-landing-page-miles':
      return <View_brand_marketing_designer_landing_page_miles />;
    case 'copywriter-portfolio-landing-page-rodney':
      return <View_copywriter_portfolio_landing_page_rodney />;
    case 'finance-advisor-portfolio-landing-page-arcfield':
      return <View_finance_advisor_portfolio_landing_page_arcfield />;
    case 'lawyer-portfolio-landing-page-alex':
      return <View_lawyer_portfolio_landing_page_alex />;
    case 'motion-artist-portfolio-landing-page-matteo':
      return <View_motion_artist_portfolio_landing_page_matteo />;
    case 'no-code-developer-portfolio-bolt':
      return <View_no_code_developer_portfolio_bolt />;
    case 'personal-yoga-trainer-portfolio-patrick':
      return <View_personal_yoga_trainer_portfolio_patrick />;
    case 'photography-portfolio-landing-page-capture':
      return <View_photography_portfolio_landing_page_capture />;
    case 'real-estate-agent-personal-website-anderson':
      return <View_real_estate_agent_personal_website_anderson />;
    case 'smm-portfolio-benjamen':
      return <View_smm_portfolio_benjamen />;
    case 'ugc-creator-portfolio-landing-page-jake':
      return <View_ugc_creator_portfolio_landing_page_jake />;
    case 'uiux-designer-portfolio-mathew':
      return <View_uiux_designer_portfolio_mathew />;
    case 'video-editor-portfolio-website-kinetix':
      return <View_video_editor_portfolio_website_kinetix />;
    case 'videography-portfolio-landing-page-brooks':
      return <View_videography_portfolio_landing_page_brooks />;
    case 'writer-portfolio-landing-page-elias-ward':
      return <View_writer_portfolio_landing_page_elias_ward />;
    case 'ai-designer-portfolio-vortex-studio':
      return <View_ai_designer_portfolio_vortex_studio />;
    case 'portfolio-cosmic':
      return <View_portfolio_cosmic />;
    case '3d-creator-portfolio-jack':
      return <View_3d_creator_portfolio_jack />;
    case 'devendhar-portfolio-animated':
      return <View_devendhar_portfolio_animated />;
    case 'devendhar-portfolio-cinematic':
      return <View_devendhar_portfolio_cinematic />;
    case 'devendhar-portfolio-minimal':
      return <View_devendhar_portfolio_minimal />;
    case 'devendhar-portfolio-3d':
      return <View_devendhar_portfolio_3d />;
    case 'maatoori-akshit-portfolio':
      return <View_maatoori_akshit_portfolio />;
    case 'video-portfolio':
      return <View_video_portfolio />;
    case 'brand-strategy-and-identity-landing-page-luma':
      return <View_brand_strategy_and_identity_landing_page_luma />;
    case 'personal-gym-trainer-landing-page-morrison':
      return <View_personal_gym_trainer_landing_page_morrison />;
    case 'longevity-wellness-landing-page-olea':
      return <View_longevity_wellness_landing_page_olea />;
    case 'video-photography-agency-landing-page':
      return <View_video_photography_agency_landing_page />;
    case 'life-coach-landing-page-kane':
      return <View_life_coach_landing_page_kane />;
    case 'digital-agency-landing-page-peredi':
      return <View_digital_agency_landing_page_peredi />;
    case 'honey-creative-agency':
      return <View_honey_growth_portfolio />;
    case 'finethought-creative-technologist':
      return <View_finethought_creative_technologist />;
    case 'inacio-nakiti-portfolio':
      return <View_inacio_nakiti_portfolio />;
    default:
      return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-slate-900 text-white font-sans">
          <h1 className="text-2xl font-bold mb-2">Portfolio Template Preview</h1>
          <p className="text-slate-400 text-sm max-w-md">
            Template "{slug}" is not currently in the active preview list.
          </p>
        </div>
      );
  }
}
