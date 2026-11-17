import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../state/app_state.dart';
import '../../widgets/buttons/app_buttons.dart';

class PricingScreen extends StatefulWidget {
  const PricingScreen({super.key});

  @override
  State<PricingScreen> createState() => _PricingScreenState();
}

class _PricingScreenState extends State<PricingScreen> {
  bool _isAnnual = true;

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Scaffold(
      backgroundColor: AppColors.warmWhite,
      body: SingleChildScrollView(
        padding: EdgeInsets.symmetric(
          vertical: isDesktop ? 48 : 28,
          horizontal: 24,
        ),
        child: MaxWidthContainer(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              // Header
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  "TRANSPARENT VALUE ARCHITECTURE",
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
                "Simple, Predictable Plans for Every Stage",
                style: AppTypography.headingXl,
                textAlign: TextAlign.center,
              ),
              AppSpacing.v10,
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 600),
                child: Text(
                  "Choose free tools for your initial resume or unlock unlimited AI rewrites, mock interview loops, and enterprise salary predictions.",
                  style: AppTypography.bodyM,
                  textAlign: TextAlign.center,
                ),
              ),
              AppSpacing.v28,

              // Annual / Monthly Billing Switch
              Container(
                padding: const EdgeInsets.all(4),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.border),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    GestureDetector(
                      onTap: () => setState(() => _isAnnual = false),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        decoration: BoxDecoration(
                          color: !_isAnnual ? AppColors.primaryBurgundy : Colors.transparent,
                          borderRadius: AppSpacing.roundedPill,
                        ),
                        child: Text(
                          "Monthly Billing",
                          style: GoogleFonts.inter(
                            fontSize: 13,
                            fontWeight: FontWeight.w600,
                            color: !_isAnnual ? AppColors.white : AppColors.textSecondary,
                          ),
                        ),
                      ),
                    ),
                    GestureDetector(
                      onTap: () => setState(() => _isAnnual = true),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        decoration: BoxDecoration(
                          color: _isAnnual ? AppColors.primaryBurgundy : Colors.transparent,
                          borderRadius: AppSpacing.roundedPill,
                        ),
                        child: Row(
                          children: [
                            Text(
                              "Annual Billing",
                              style: GoogleFonts.inter(
                                fontSize: 13,
                                fontWeight: FontWeight.w600,
                                color: _isAnnual ? AppColors.white : AppColors.textSecondary,
                              ),
                            ),
                            AppSpacing.h6,
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                              decoration: BoxDecoration(
                                color: _isAnnual ? AppColors.white.withOpacity(0.2) : AppColors.burgundyTint,
                                borderRadius: AppSpacing.roundedPill,
                              ),
                              child: Text(
                                "SAVE 35%",
                                style: GoogleFonts.inter(
                                  fontSize: 10,
                                  fontWeight: FontWeight.w800,
                                  color: _isAnnual ? AppColors.white : AppColors.primaryBurgundy,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              AppSpacing.v40,

              // 3 Pricing Cards
              isDesktop
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(child: _buildStarterCard(appState)),
                        AppSpacing.h24,
                        Expanded(child: _buildProCard(appState)),
                        AppSpacing.h24,
                        Expanded(child: _buildEnterpriseCard(appState)),
                      ],
                    )
                  : Column(
                      children: [
                        _buildStarterCard(appState),
                        AppSpacing.v24,
                        _buildProCard(appState),
                        AppSpacing.v24,
                        _buildEnterpriseCard(appState),
                      ],
                    ),
              AppSpacing.v56,

              // Detailed Feature Comparison Matrix
              Text("DETAILED FEATURE COMPARISON", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
              AppSpacing.v16,
              _buildFeatureComparisonTable(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildStarterCard(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.card,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("STARTER", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.textTertiary)),
          AppSpacing.v12,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text("\$0", style: GoogleFonts.plusJakartaSans(fontSize: 36, fontWeight: FontWeight.w900, color: AppColors.textPrimary)),
              AppSpacing.h4,
              Text("forever", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary)),
            ],
          ),
          AppSpacing.v12,
          Text("Essential resume building & baseline ATS score diagnostic for job seekers.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v24,
          const Divider(color: AppColors.borderLight, height: 1),
          AppSpacing.v20,
          _FeatureRow(text: "1 Active ATS Resume"),
          _FeatureRow(text: "Standard PDF Export"),
          _FeatureRow(text: "Baseline 88-Point ATS Score"),
          _FeatureRow(text: "Verified Job Board Matching"),
          AppSpacing.v28,
          AppButton.secondary(
            text: "Get Started Free",
            isFullWidth: true,
            onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
          ),
        ],
      ),
    );
  }

  Widget _buildProCard(AppState appState) {
    final price = _isAnnual ? "\$14" : "\$19";

    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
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
                child: Text("MOST POPULAR", style: GoogleFonts.inter(fontSize: 9.5, fontWeight: FontWeight.w800, color: AppColors.white)),
              ),
            ],
          ),
          AppSpacing.v12,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text(price, style: GoogleFonts.plusJakartaSans(fontSize: 36, fontWeight: FontWeight.w900, color: AppColors.primaryBurgundy)),
              AppSpacing.h4,
              Text("/ month", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary)),
            ],
          ),
          AppSpacing.v12,
          Text("Full autonomous career acceleration with unlimited AI rewrites and mock interviews.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v24,
          const Divider(color: AppColors.borderLight, height: 1),
          AppSpacing.v20,
          _FeatureRow(text: "Unlimited Resumes & Role Tailoring"),
          _FeatureRow(text: "Gemini 1.5 Pro AI Metric Enhancer"),
          _FeatureRow(text: "32+ Enterprise ATS Templates"),
          _FeatureRow(text: "Unlimited AI Mock Interview Loops"),
          _FeatureRow(text: "Skill Gap & Salary Benchmarks"),
          AppSpacing.v28,
          AppButton.primary(
            text: "Upgrade to Pro",
            isFullWidth: true,
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("Redirecting to Stripe Pro Checkout..."), backgroundColor: AppColors.primaryBurgundy),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildEnterpriseCard(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.card,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("ORGANIZATIONS", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.textTertiary)),
          AppSpacing.v12,
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text("Custom", style: GoogleFonts.plusJakartaSans(fontSize: 34, fontWeight: FontWeight.w900, color: AppColors.textPrimary)),
            ],
          ),
          AppSpacing.v12,
          Text("Workforce intelligence and placement cell tools for colleges and corporations.", style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary)),
          AppSpacing.v24,
          const Divider(color: AppColors.borderLight, height: 1),
          AppSpacing.v20,
          _FeatureRow(text: "Campus Placement Cell Console"),
          _FeatureRow(text: "Cohort-wide ATS Benchmarking"),
          _FeatureRow(text: "Direct Recruiter Export Drive"),
          _FeatureRow(text: "SSO (Okta/SAML) & SOC2 Compliant"),
          AppSpacing.v28,
          AppButton.secondary(
            text: "Contact Enterprise",
            isFullWidth: true,
            onPressed: () => appState.navigateTo(AppScreen.organizations),
          ),
        ],
      ),
    );
  }

  Widget _buildFeatureComparisonTable() {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border),
      ),
      padding: const EdgeInsets.all(24),
      child: Column(
        children: const [
          _ComparisonRow(feature: "ATS Resumes Allowed", free: "1", pro: "Unlimited", enterprise: "Unlimited"),
          _ComparisonRow(feature: "AI Metric Rewrite Formula", free: "Basic", pro: "Full Gemini Pro", enterprise: "Custom Tuned"),
          _ComparisonRow(feature: "Fortune 500 Templates", free: "3", pro: "All 32+", enterprise: "Custom Branded"),
          _ComparisonRow(feature: "AI Mock Technical Interviews", free: "1 / Month", pro: "Unlimited", enterprise: "Unlimited"),
          _ComparisonRow(feature: "Skill Gap & Salary Modeling", free: "Preview", pro: "Full Access", enterprise: "Full Access"),
          _ComparisonRow(feature: "Export Formats", free: "PDF", pro: "PDF, Word, TXT", enterprise: "Batch ZIP, API"),
        ],
      ),
    );
  }
}

class _FeatureRow extends StatelessWidget {
  final String text;

  const _FeatureRow({required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        children: [
          const Icon(Icons.check_rounded, size: 15, color: AppColors.primaryBurgundy),
          AppSpacing.h8,
          Expanded(child: Text(text, style: GoogleFonts.inter(fontSize: 13, color: AppColors.textPrimary))),
        ],
      ),
    );
  }
}

class _ComparisonRow extends StatelessWidget {
  final String feature;
  final String free;
  final String pro;
  final String enterprise;

  const _ComparisonRow({
    required this.feature,
    required this.free,
    required this.pro,
    required this.enterprise,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(
        children: [
          Expanded(flex: 4, child: Text(feature, style: GoogleFonts.inter(fontSize: 13.5, fontWeight: FontWeight.w600, color: AppColors.textPrimary))),
          Expanded(flex: 2, child: Text(free, style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary))),
          Expanded(flex: 2, child: Text(pro, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy))),
          Expanded(flex: 2, child: Text(enterprise, style: GoogleFonts.inter(fontSize: 13, color: AppColors.textSecondary))),
        ],
      ),
    );
  }
}
