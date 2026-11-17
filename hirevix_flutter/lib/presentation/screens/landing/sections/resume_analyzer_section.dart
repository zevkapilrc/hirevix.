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

class ResumeAnalyzerSection extends StatelessWidget {
  const ResumeAnalyzerSection({super.key});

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
                "DEEP ATS DIAGNOSTICS",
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
              "See Exactly What ATS Parsers & Recruiters See",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Upload any PDF or DOCX. Hirevix evaluates keyword density, bullet quantification, role affinity, and ATS compliance against real recruiter databases.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Diagnostic Visual Card
            Container(
              decoration: BoxDecoration(
                color: AppColors.warmWhite,
                borderRadius: AppSpacing.roundedXl,
                border: Border.all(color: AppColors.border),
                boxShadow: AppShadows.card,
              ),
              padding: const EdgeInsets.all(32),
              child: isDesktop
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        // Left: Score Dial Card
                        Expanded(
                          flex: 5,
                          child: _buildScoreDialCard(),
                        ),
                        AppSpacing.h40,
                        // Right: Dimension Bars & AI Recommendations
                        Expanded(
                          flex: 7,
                          child: _buildDiagnosticBars(appState),
                        ),
                      ],
                    )
                  : Column(
                      children: [
                        _buildScoreDialCard(),
                        AppSpacing.v32,
                        _buildDiagnosticBars(appState),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildScoreDialCard() {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.subtle,
      ),
      child: Column(
        children: [
          Container(
            width: 120,
            height: 120,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: AppColors.burgundyTint,
              border: Border.all(color: AppColors.primaryBurgundy, width: 3),
            ),
            child: Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    "87",
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 38,
                      fontWeight: FontWeight.w900,
                      color: AppColors.primaryBurgundy,
                    ),
                  ),
                  Text(
                    "OUT OF 100",
                    style: GoogleFonts.inter(
                      fontSize: 9.5,
                      fontWeight: FontWeight.w700,
                      color: AppColors.primaryBurgundy,
                    ),
                  ),
                ],
              ),
            ),
          ),
          AppSpacing.v20,
          Text(
            "Strong Competency Match",
            style: GoogleFonts.plusJakartaSans(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v6,
          Text(
            "Your resume ranks in the top 8% of applicants for Senior Full-Stack and Distributed Systems roles.",
            style: GoogleFonts.inter(
              fontSize: 13,
              height: 1.45,
              color: AppColors.textSecondary,
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }

  Widget _buildDiagnosticBars(AppState appState) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _DiagnosticBarItem(label: "Impact & Quantified Results", score: 91, status: "Excellent"),
        AppSpacing.v12,
        _DiagnosticBarItem(label: "Technical Stack Keyword Match", score: 85, status: "Good"),
        AppSpacing.v12,
        _DiagnosticBarItem(label: "Experience Progression & Chronology", score: 89, status: "Strong"),
        AppSpacing.v12,
        _DiagnosticBarItem(label: "ATS Formatting & Parser Structure", score: 96, status: "Optimal"),
        AppSpacing.v28,

        // High priority improvement callout
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.burgundyTint,
            borderRadius: AppSpacing.roundedMd,
            border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
          ),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Icon(Icons.lightbulb_outline_rounded, size: 18, color: AppColors.primaryBurgundy),
              AppSpacing.h10,
              Expanded(
                child: Text(
                  "Critical recommendation: Add Kubernetes cluster scaling and PyTorch latency numbers to your experience bullets to increase recruiter match to 94%.",
                  style: GoogleFonts.inter(
                    fontSize: 12.5,
                    height: 1.45,
                    color: AppColors.textPrimary,
                  ),
                ),
              ),
            ],
          ),
        ),
        AppSpacing.v24,

        AppButton.primary(
          text: "Upload Resume for Free Analysis",
          icon: Icons.upload_file_rounded,
          onPressed: () => appState.navigateTo(AppScreen.resumeAnalyzer),
        ),
      ],
    );
  }
}

class _DiagnosticBarItem extends StatelessWidget {
  final String label;
  final int score;
  final String status;

  const _DiagnosticBarItem({
    required this.label,
    required this.score,
    required this.status,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: AppColors.textPrimary,
              ),
            ),
            Row(
              children: [
                Text(
                  status,
                  style: GoogleFonts.inter(
                    fontSize: 11.5,
                    fontWeight: FontWeight.w600,
                    color: AppColors.textTertiary,
                  ),
                ),
                AppSpacing.h8,
                Text(
                  "$score%",
                  style: GoogleFonts.jetBrainsMono(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ],
            ),
          ],
        ),
        AppSpacing.v6,
        ClipRRect(
          borderRadius: AppSpacing.roundedPill,
          child: LinearProgressIndicator(
            value: score / 100,
            minHeight: 7,
            backgroundColor: AppColors.border,
            valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primaryBurgundy),
          ),
        ),
      ],
    );
  }
}
