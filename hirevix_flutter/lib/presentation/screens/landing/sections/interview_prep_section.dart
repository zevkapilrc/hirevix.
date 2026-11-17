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

class InterviewPrepSection extends StatelessWidget {
  const InterviewPrepSection({super.key});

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
                "AI INTERVIEW ARENA",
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
              "Practice High-Stakes Technical & Behavioral Rounds",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Never enter a live round cold. Hirevix simulates realistic enterprise interviewer personas with instant rubric scoring across technical accuracy, structure, and communication.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Simulated Interviewer & Rubric Box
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
                        Expanded(
                          flex: 6,
                          child: _buildPromptWindow(),
                        ),
                        AppSpacing.h40,
                        Expanded(
                          flex: 6,
                          child: _buildRubricScoring(appState),
                        ),
                      ],
                    )
                  : Column(
                      children: [
                        _buildPromptWindow(),
                        AppSpacing.v32,
                        _buildRubricScoring(appState),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildPromptWindow() {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.borderLight),
        boxShadow: AppShadows.subtle,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            alignment: WrapAlignment.spaceBetween,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 10,
                    height: 10,
                    decoration: const BoxDecoration(
                      color: AppColors.error,
                      shape: BoxShape.circle,
                    ),
                  ),
                  AppSpacing.h8,
                  Text(
                    "RECORDING LIVE (02:14)",
                    style: GoogleFonts.jetBrainsMono(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: AppColors.error,
                    ),
                  ),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.softSurface,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  "System Design • Distributed Caching",
                  style: GoogleFonts.inter(fontSize: 11, color: AppColors.textSecondary),
                ),
              ),
            ],
          ),
          AppSpacing.v16,
          Text(
            "\"How would you design a distributed cache invalidation protocol across 4 multi-region clusters experiencing high write bursts?\"",
            style: GoogleFonts.plusJakartaSans(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              height: 1.45,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v16,
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.softSurface,
              borderRadius: AppSpacing.roundedMd,
            ),
            child: Text(
              "Candidate Response: 'I would employ a write-through hybrid with a centralized Kafka log acting as an immutable sequence of invalidate events. Edge nodes subscribe with consumer groups to evict local LRU keys asynchronously...'",
              style: GoogleFonts.inter(
                fontSize: 12.5,
                height: 1.5,
                fontStyle: FontStyle.italic,
                color: AppColors.textSecondary,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildRubricScoring(AppState appState) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              "AI RUBRIC EVALUATION",
              style: GoogleFonts.inter(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                letterSpacing: 0.8,
                color: AppColors.primaryBurgundy,
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.successBg,
                borderRadius: AppSpacing.roundedPill,
              ),
              child: Text(
                "HIRE DECISION (92%)",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  color: AppColors.success,
                ),
              ),
            ),
          ],
        ),
        AppSpacing.v16,
        _RubricMetric(label: "Technical Accuracy & Depth", score: 94),
        AppSpacing.v10,
        _RubricMetric(label: "STAR Framework & Structuring", score: 90),
        AppSpacing.v10,
        _RubricMetric(label: "Communication Clarity & Executive Presence", score: 88),
        AppSpacing.v10,
        _RubricMetric(label: "Trade-off Analysis & Edge Cases", score: 92),
        AppSpacing.v24,

        AppButton.primary(
          text: "Start Mock Interview Simulation",
          icon: Icons.videocam_outlined,
          onPressed: () => appState.navigateTo(AppScreen.interview),
        ),
      ],
    );
  }
}

class _RubricMetric extends StatelessWidget {
  final String label;
  final int score;

  const _RubricMetric({required this.label, required this.score});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Expanded(
              child: Text(
                label,
                style: GoogleFonts.inter(fontSize: 12.5, color: AppColors.textSecondary),
              ),
            ),
            AppSpacing.h8,
            Text(
              "$score%",
              style: GoogleFonts.jetBrainsMono(
                fontSize: 12.5,
                fontWeight: FontWeight.w700,
                color: AppColors.primaryBurgundy,
              ),
            ),
          ],
        ),
        AppSpacing.v6,
        ClipRRect(
          borderRadius: AppSpacing.roundedPill,
          child: LinearProgressIndicator(
            value: score / 100,
            minHeight: 6,
            backgroundColor: AppColors.border,
            valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primaryBurgundy),
          ),
        ),
      ],
    );
  }
}
