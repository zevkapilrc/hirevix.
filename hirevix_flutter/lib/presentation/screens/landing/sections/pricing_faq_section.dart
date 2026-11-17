import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../state/app_state.dart';
import '../../../widgets/buttons/app_buttons.dart';

class PricingFaqSection extends StatefulWidget {
  const PricingFaqSection({super.key});

  @override
  State<PricingFaqSection> createState() => _PricingFaqSectionState();
}

class _PricingFaqSectionState extends State<PricingFaqSection> {
  int _openFaqIndex = 0;

  final List<_FaqItem> _faqs = [
    _FaqItem(
      question: "How does Hirevix ensure 99%+ ATS parser compatibility?",
      answer:
          "Hirevix resumes are compiled using machine-readable single-column layouts with standard font glyphs and zero parsing traps (such as multi-column nested tables, graphics, or textboxes). Every template is tested against Workday, Greenhouse, Taleo, and Lever.",
    ),
    _FaqItem(
      question: "Can I use Hirevix for free without entering a credit card?",
      answer:
          "Yes! The Starter plan is 100% free forever and includes 1 full ATS resume, unlimited downloads in standard format, real-time diagnostic checks, and access to job matching.",
    ),
    _FaqItem(
      question: "How does the AI rewrite my resume bullets with metrics?",
      answer:
          "Our Gemini 1.5 Pro integration identifies qualitative and passive verbs in your experience entries and rephrases them using the Google XYZ formula: 'Accomplished [X] as measured by [Y] by doing [Z]'. You retain complete editorial control.",
    ),
    _FaqItem(
      question: "How does the Mock Interview simulation evaluate my answers?",
      answer:
          "Our interview engine analyzes your spoken or typed technical answers against senior engineering rubrics, measuring technical accuracy, structural clarity (STAR framework), brevity, and trade-off considerations.",
    ),
    _FaqItem(
      question: "Do you offer institutional pricing for colleges and universities?",
      answer:
          "Yes! Hirevix Campus provides bulk seats for placement cells and academic departments, enabling batch verification of student resumes and direct recruiter access.",
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      color: AppColors.white,
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 80 : 48,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.burgundyTint,
                borderRadius: AppSpacing.roundedPill,
              ),
              child: Text(
                "TRANSPARENT VALUE",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: AppColors.primaryBurgundy,
                ),
              ),
            ),
            AppSpacing.v12,
            Text(
              "Invest in Your Long-Term Career Velocity",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Get started for free or unlock unlimited AI bullet optimizations, mock interview loops, and enterprise salary predictions.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Pricing Cards Preview
            isDesktop
                ? Row(
                    children: [
                      Expanded(child: _buildFreePlan(appState)),
                      AppSpacing.h24,
                      Expanded(child: _buildProPlan(appState)),
                      AppSpacing.h24,
                      Expanded(child: _buildEnterprisePlan(appState)),
                    ],
                  )
                : Column(
                    children: [
                      _buildFreePlan(appState),
                      AppSpacing.v24,
                      _buildProPlan(appState),
                      AppSpacing.v24,
                      _buildEnterprisePlan(appState),
                    ],
                  ),

            AppSpacing.v64,

            // FAQ Accordion
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 780),
              child: Column(
                children: [
                  Text(
                    "Frequently Asked Questions",
                    style: AppTypography.headingL,
                    textAlign: TextAlign.center,
                  ),
                  AppSpacing.v28,
                  ..._faqs.asMap().entries.map((entry) {
                    final idx = entry.key;
                    final faq = entry.value;
                    final isOpen = _openFaqIndex == idx;

                    return Container(
                      margin: const EdgeInsets.only(bottom: 12),
                      decoration: BoxDecoration(
                        color: AppColors.warmWhite,
                        borderRadius: AppSpacing.roundedLg,
                        border: Border.all(color: isOpen ? AppColors.primaryBurgundy : AppColors.border),
                      ),
                      child: Column(
                        children: [
                          InkWell(
                            borderRadius: AppSpacing.roundedLg,
                            onTap: () {
                              setState(() {
                                _openFaqIndex = isOpen ? -1 : idx;
                              });
                            },
                            child: Padding(
                              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                              child: Row(
                                children: [
                                  Expanded(
                                    child: Text(
                                      faq.question,
                                      style: GoogleFonts.inter(
                                        fontSize: 14.5,
                                        fontWeight: FontWeight.w600,
                                        color: AppColors.textPrimary,
                                      ),
                                    ),
                                  ),
                                  Icon(
                                    isOpen ? Icons.keyboard_arrow_up_rounded : Icons.keyboard_arrow_down_rounded,
                                    color: isOpen ? AppColors.primaryBurgundy : AppColors.textTertiary,
                                  ),
                                ],
                              ),
                            ),
                          ),
                          if (isOpen)
                            Padding(
                              padding: const EdgeInsets.fromLTRB(20, 0, 20, 18),
                              child: Text(
                                faq.answer,
                                style: GoogleFonts.inter(
                                  fontSize: 13.5,
                                  height: 1.55,
                                  color: AppColors.textSecondary,
                                ),
                              ),
                            ),
                        ],
                      ),
                    );
                  }),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFreePlan(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.card,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("STARTER", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.textTertiary)),
          AppSpacing.v10,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text("\$0", style: GoogleFonts.plusJakartaSans(fontSize: 32, fontWeight: FontWeight.w900, color: AppColors.textPrimary)),
              AppSpacing.h4,
              Text("/ month", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary)),
            ],
          ),
          AppSpacing.v12,
          Text("Essential resume building and basic ATS diagnostics for job seekers.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v20,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v16,
          _PlanFeature(text: "1 Active ATS Resume"),
          _PlanFeature(text: "Standard PDF & Plaintext Export"),
          _PlanFeature(text: "Basic 88-Point ATS Score"),
          _PlanFeature(text: "Verified Job Board Matching"),
          AppSpacing.v24,
          AppButton.secondary(
            text: "Get Started Free",
            isFullWidth: true,
            onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
          ),
        ],
      ),
    );
  }

  Widget _buildProPlan(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.primaryBurgundy, width: 2),
        boxShadow: AppShadows.cardHover,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text("PRO INTELLIGENCE", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(color: AppColors.primaryBurgundy, borderRadius: AppSpacing.roundedPill),
                child: Text("POPULAR", style: GoogleFonts.inter(fontSize: 9.5, fontWeight: FontWeight.w800, color: AppColors.white)),
              ),
            ],
          ),
          AppSpacing.v10,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text("\$19", style: GoogleFonts.plusJakartaSans(fontSize: 32, fontWeight: FontWeight.w900, color: AppColors.primaryBurgundy)),
              AppSpacing.h4,
              Text("/ month", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary)),
            ],
          ),
          AppSpacing.v12,
          Text("Full autonomous career acceleration with unlimited AI rewrites and mock interviews.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v20,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v16,
          _PlanFeature(text: "Unlimited Resumes & Tailoring"),
          _PlanFeature(text: "Gemini AI Metric Bullet Enhancer"),
          _PlanFeature(text: "32+ Enterprise ATS Templates"),
          _PlanFeature(text: "Unlimited AI Mock Interviews"),
          _PlanFeature(text: "Skill Gap & Salary Benchmarks"),
          AppSpacing.v24,
          AppButton.primary(
            text: "Upgrade to Pro",
            isFullWidth: true,
            onPressed: () => appState.navigateTo(AppScreen.pricing),
          ),
        ],
      ),
    );
  }

  Widget _buildEnterprisePlan(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.card,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("ORGANIZATION", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.textTertiary)),
          AppSpacing.v10,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text("Custom", style: GoogleFonts.plusJakartaSans(fontSize: 30, fontWeight: FontWeight.w900, color: AppColors.textPrimary)),
            ],
          ),
          AppSpacing.v12,
          Text("Workforce intelligence and placement cell tools for colleges and corporations.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v20,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v16,
          _PlanFeature(text: "Campus Placement Cell Console"),
          _PlanFeature(text: "Cohort-wide ATS Benchmarking"),
          _PlanFeature(text: "Dedicated Recruiter Drive Export"),
          _PlanFeature(text: "SSO & Custom Domain Integration"),
          AppSpacing.v24,
          AppButton.secondary(
            text: "Contact Enterprise",
            isFullWidth: true,
            onPressed: () => appState.navigateTo(AppScreen.organizations),
          ),
        ],
      ),
    );
  }
}

class _PlanFeature extends StatelessWidget {
  final String text;

  const _PlanFeature({required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        children: [
          const Icon(Icons.check_rounded, size: 15, color: AppColors.primaryBurgundy),
          AppSpacing.h8,
          Expanded(
            child: Text(
              text,
              style: GoogleFonts.inter(fontSize: 13, color: AppColors.textPrimary),
            ),
          ),
        ],
      ),
    );
  }
}

class _FaqItem {
  final String question;
  final String answer;

  _FaqItem({required this.question, required this.answer});
}
