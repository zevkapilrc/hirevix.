import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/responsive/responsive_layout.dart';

class TrustStripSection extends StatelessWidget {
  const TrustStripSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border.symmetric(
          horizontal: BorderSide(color: AppColors.border, width: 1),
        ),
      ),
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 36 : 28,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: Column(
          children: [
            // Headline
            Text(
              "POWERING CAREER VELOCITY FOR CANDIDATES AND ENTERPRISE INSTITUTIONS GLOBALLY",
              style: GoogleFonts.inter(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                letterSpacing: 1.0,
                color: AppColors.textTertiary,
              ),
              textAlign: TextAlign.center,
            ),
            AppSpacing.v28,

            // 4 Core Metrics
            Wrap(
              spacing: isDesktop ? 64 : 32,
              runSpacing: 20,
              alignment: WrapAlignment.center,
              children: const [
                _TrustMetric(value: "2,400,000+", label: "ATS Resumes Generated"),
                _TrustMetric(value: "94.2%", label: "Target Interview Callback Rate"),
                _TrustMetric(value: "180+", label: "Universities & Campus Partners"),
                _TrustMetric(value: "38%", label: "Average Compensation Uplift"),
              ],
            ),
            AppSpacing.v28,

            // Partner badges
            Wrap(
              spacing: 24,
              runSpacing: 12,
              alignment: WrapAlignment.center,
              children: [
                _PartnerBadge(name: "Stanford University"),
                _PartnerBadge(name: "MIT Career Hub"),
                _PartnerBadge(name: "Google Cloud Ecosystem"),
                _PartnerBadge(name: "AWS EdTech Partner"),
                _PartnerBadge(name: "Harvard Extension"),
                _PartnerBadge(name: "Meta Infrastructure"),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _TrustMetric extends StatelessWidget {
  final String value;
  final String label;

  const _TrustMetric({required this.value, required this.label});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(
          value,
          style: GoogleFonts.plusJakartaSans(
            fontSize: 26,
            fontWeight: FontWeight.w800,
            letterSpacing: -0.5,
            color: AppColors.primaryBurgundy,
          ),
        ),
        AppSpacing.v4,
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 12.5,
            fontWeight: FontWeight.w500,
            color: AppColors.textSecondary,
          ),
        ),
      ],
    );
  }
}

class _PartnerBadge extends StatelessWidget {
  final String name;

  const _PartnerBadge({required this.name});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
      decoration: BoxDecoration(
        color: AppColors.softSurface,
        borderRadius: AppSpacing.roundedPill,
        border: Border.all(color: AppColors.border),
      ),
      child: Text(
        name,
        style: GoogleFonts.inter(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: AppColors.textSecondary,
        ),
      ),
    );
  }
}
