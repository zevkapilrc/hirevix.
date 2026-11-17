import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import 'sections/hero_section.dart';
import 'sections/trust_strip_section.dart';
import 'sections/workspace_ecosystem_section.dart';
import 'sections/resume_builder_showcase_section.dart';
import 'sections/template_gallery_section.dart';
import 'sections/resume_analyzer_section.dart';
import 'sections/before_after_section.dart';
import 'sections/job_intelligence_section.dart';
import 'sections/career_path_section.dart';
import 'sections/interview_prep_section.dart';
import 'sections/organizations_section.dart';
import 'sections/pricing_faq_section.dart';
import 'sections/final_cta_section.dart';
import '../../widgets/navigation/global_footer.dart';

class LandingScreen extends StatelessWidget {
  const LandingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: Column(
        children: const [
          // 01. Hero with interactive Live Editor Mockup
          HeroSection(),

          // 02. Social Proof / Trust Strip & Partner Logos
          TrustStripSection(),

          // 03. "One Career Workspace" 6 Core Feature Pillars
          WorkspaceEcosystemSection(),

          // 04. Precision Resume Architecture 4-Step Showcase
          ResumeBuilderShowcaseSection(),

          // 05. Curated Template Marketplace Showcase
          TemplateGallerySection(),

          // 06. Deep ATS Diagnostics & Real-Time Scoring
          ResumeAnalyzerSection(),

          // 07. Weak Bullets vs Quantified Impact Comparison
          BeforeAfterSection(),

          // 08. Predictive Job Intelligence & Active Requisitions
          JobIntelligenceSection(),

          // 09. Interactive Career Path Trajectory Mapping
          CareerPathSection(),

          // 10. AI Interview Arena & Technical Rubric
          InterviewPrepSection(),

          // 11. Campus & Enterprise Infrastructure
          OrganizationsSection(),

          // 12. Transparent Value & 5-Item FAQ Accordion
          PricingFaqSection(),

          // 13. Final Closing Deep Burgundy Banner CTA
          FinalCtaSection(),

          // 14. Global Footer
          GlobalFooter(),
        ],
      ),
    );
  }
}
