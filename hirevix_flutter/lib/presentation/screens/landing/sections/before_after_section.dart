import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';

class BeforeAfterSection extends StatelessWidget {
  const BeforeAfterSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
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
                "QUANTIFIED IMPACT ENGINE",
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
              "Weak Bullets vs. Quantified Engineering Impact",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Recruiters spend an average of 6 seconds reviewing resumes. Transform passive task summaries into metric-backed achievements that demand an interview.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Before / After Cards Grid
            isDesktop
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(child: _buildBeforeCard()),
                      AppSpacing.h24,
                      Expanded(child: _buildAfterCard()),
                    ],
                  )
                : Column(
                    children: [
                      _buildBeforeCard(),
                      AppSpacing.v24,
                      _buildAfterCard(),
                    ],
                  ),
          ],
        ),
      ),
    );
  }

  Widget _buildBeforeCard() {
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
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.errorBg,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.errorBorder),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.close_rounded, size: 12, color: AppColors.error),
                    AppSpacing.h4,
                    Text(
                      "BEFORE HIREVIX",
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        color: AppColors.error,
                      ),
                    ),
                  ],
                ),
              ),
              Text(
                "ATS Score: 46%",
                style: GoogleFonts.inter(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: AppColors.error,
                ),
              ),
            ],
          ),
          AppSpacing.v20,
          Text(
            "\"Responsible for building frontend features in React and helping the backend team manage server instances and databases.\"",
            style: GoogleFonts.inter(
              fontSize: 14,
              height: 1.55,
              color: AppColors.textSecondary,
              fontStyle: FontStyle.italic,
            ),
          ),
          AppSpacing.v20,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v16,
          _DiagnosticCritique(icon: Icons.close_rounded, color: AppColors.error, text: "Zero metrics, scale, or dollar impact"),
          AppSpacing.v8,
          _DiagnosticCritique(icon: Icons.close_rounded, color: AppColors.error, text: "Passive language ('Responsible for')"),
          AppSpacing.v8,
          _DiagnosticCritique(icon: Icons.close_rounded, color: AppColors.error, text: "Vague technologies without architectural context"),
        ],
      ),
    );
  }

  Widget _buildAfterCard() {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.4), width: 1.5),
        boxShadow: AppShadows.cardHover,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.auto_awesome_rounded, size: 12, color: AppColors.primaryBurgundy),
                    AppSpacing.h4,
                    Text(
                      "HIREVIX AI REWRITE",
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.successBg,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  "ATS Score: 96%",
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: AppColors.success,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v20,
          Text(
            "\"Architected distributed event-streaming microservices with Kafka and Go, processing 140M daily events with 99.99% uptime while slashing AWS compute spend by 27% (\$180K/year).\"",
            style: GoogleFonts.inter(
              fontSize: 14,
              height: 1.55,
              fontWeight: FontWeight.w500,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v20,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v16,
          _DiagnosticCritique(icon: Icons.check_circle_rounded, color: AppColors.success, text: "Quantified volume (140M events/day) & savings (\$180K)"),
          AppSpacing.v8,
          _DiagnosticCritique(icon: Icons.check_circle_rounded, color: AppColors.success, text: "Active leadership verb ('Architected', 'Slashing')"),
          AppSpacing.v8,
          _DiagnosticCritique(icon: Icons.check_circle_rounded, color: AppColors.success, text: "Exact enterprise keywords (Kafka, Go, Microservices)"),
        ],
      ),
    );
  }
}

class _DiagnosticCritique extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String text;

  const _DiagnosticCritique({required this.icon, required this.color, required this.text});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Icon(icon, size: 15, color: color),
        AppSpacing.h8,
        Expanded(
          child: Text(
            text,
            style: GoogleFonts.inter(
              fontSize: 12.5,
              color: AppColors.textSecondary,
            ),
          ),
        ),
      ],
    );
  }
}
