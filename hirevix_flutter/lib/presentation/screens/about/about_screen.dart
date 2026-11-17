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

class AboutScreen extends StatelessWidget {
  const AboutScreen({super.key});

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
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  "OUR MISSION & ETHOS",
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.8,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ),
              AppSpacing.v16,
              Text(
                "Why We Built Hirevix",
                style: AppTypography.displayL,
              ),
              AppSpacing.v16,
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 780),
                child: Text(
                  "The modern hiring market is broken by automated black-box screening, opaque ATS filters, and fragmented career tooling. We built Hirevix to give every ambitious engineer, student, and enterprise workforce the intelligence needed to compete at the highest tier.",
                  style: GoogleFonts.inter(
                    fontSize: 18,
                    height: 1.6,
                    color: AppColors.textSecondary,
                  ),
                ),
              ),
              AppSpacing.v48,

              // Editorial Story Section
              Container(
                padding: const EdgeInsets.all(36),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: AppSpacing.roundedXl,
                  border: Border.all(color: AppColors.border),
                  boxShadow: AppShadows.card,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "THE PROBLEM WITH STATUS-QUO RECRUITMENT",
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                    AppSpacing.v16,
                    Text(
                      "75% of qualified engineering candidates are rejected before a human recruiter ever sees their name.",
                      style: AppTypography.headingL,
                    ),
                    AppSpacing.v12,
                    Text(
                      "Most applicants are filtered out not because of lack of talent, but because of parsing mismatches, qualitative rather than quantified achievements, and lack of alignment with automated keyword indices.\n\nHirevix inverts this equation. By combining Gemini AI synthesis with real-time parser benchmarking, we give candidates complete transparency over their resume's machine readability and career trajectory.",
                      style: GoogleFonts.inter(
                        fontSize: 14.5,
                        height: 1.65,
                        color: AppColors.textSecondary,
                      ),
                    ),
                  ],
                ),
              ),
              AppSpacing.v36,

              // Core Values Grid
              Text("OUR GUIDING PRINCIPLES", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
              AppSpacing.v16,
              LayoutBuilder(
                builder: (context, constraints) {
                  final double width = constraints.maxWidth;
                  final int crossAxisCount = width > 1024 ? 3 : (width > 640 ? 2 : 1);
                  final double itemWidth = (width - ((crossAxisCount - 1) * 24)) / crossAxisCount;

                  return Wrap(
                    spacing: 24,
                    runSpacing: 24,
                    children: [
                      SizedBox(
                        width: itemWidth,
                        child: _ValueCard(
                          icon: Icons.verified_user_outlined,
                          title: "Zero Artificial Slop",
                          desc: "We don't generate hallucinated buzzwords. Every AI optimization requires your verified metrics and technical reality.",
                        ),
                      ),
                      SizedBox(
                        width: itemWidth,
                        child: _ValueCard(
                          icon: Icons.visibility_outlined,
                          title: "Absolute Transparency",
                          desc: "You always see the exact rubric, score components, and parser heuristics behind every recommendation.",
                        ),
                      ),
                      SizedBox(
                        width: itemWidth,
                        child: _ValueCard(
                          icon: Icons.lock_outline_rounded,
                          title: "Candidate Data Sovereignty",
                          desc: "Your resumes and interview answers are never sold to external data brokers or used to train public LLM models without consent.",
                        ),
                      ),
                    ],
                  );
                },
              ),
              AppSpacing.v48,

              // CTA
              Center(
                child: Column(
                  children: [
                    Text("Ready to accelerate your engineering trajectory?", style: AppTypography.headingM),
                    AppSpacing.v16,
                    AppButton.primary(
                      text: "Build Your ATS Resume in 2 Minutes",
                      size: AppButtonSize.lg,
                      icon: Icons.edit_document,
                      onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ValueCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String desc;

  const _ValueCard({required this.icon, required this.title, required this.desc});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.subtle,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(color: AppColors.burgundyTint, borderRadius: AppSpacing.roundedSm),
            child: Icon(icon, color: AppColors.primaryBurgundy, size: 20),
          ),
          AppSpacing.v16,
          Text(title, style: GoogleFonts.plusJakartaSans(fontSize: 16, fontWeight: FontWeight.w700, color: AppColors.textPrimary)),
          AppSpacing.v8,
          Text(desc, style: GoogleFonts.inter(fontSize: 13, height: 1.5, color: AppColors.textSecondary)),
        ],
      ),
    );
  }
}
