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

class OrganizationsSection extends StatelessWidget {
  const OrganizationsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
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
                "INSTITUTIONAL & ENTERPRISE INFRASTRUCTURE",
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
              "Built for Campuses and Global Enterprises",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Whether orchestrating campus placements for 5,000 university students or scaling internal talent mobility across 20,000 enterprise employees, Hirevix provides institutional-grade intelligence.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Two Enterprise Pillar Cards
            isDesktop
                ? Row(
                    children: [
                      Expanded(
                        child: _buildOrgCard(
                          icon: Icons.account_balance_outlined,
                          badge: "FOR UNIVERSITIES",
                          title: "Campus Placement & Student Readiness",
                          description:
                              "Empower university placement officers and deans with real-time cohort analytics, batch resume verification, and corporate recruiter matching pipelines.",
                          points: [
                            "Cohort-wide ATS diagnostic benchmarks",
                            "One-click corporate campus drive resume export",
                            "AI placement cell officer automation",
                            "Student readiness and interview practice tracking",
                          ],
                          onTap: () => appState.navigateTo(AppScreen.organizations),
                        ),
                      ),
                      AppSpacing.h32,
                      Expanded(
                        child: _buildOrgCard(
                          icon: Icons.business_rounded,
                          badge: "FOR ENTERPRISES",
                          title: "Workforce Intelligence & Talent Mobility",
                          description:
                              "Understand internal engineering talent depth, map organizational skill gaps, and retain top performers with internal career trajectory pathways.",
                          points: [
                            "Enterprise workforce skill ontology & graph",
                            "Internal role mobility & succession modeling",
                            "Automated requisition calibration & screening",
                            "SOC2 Type II, GDPR, and SSO compliance",
                          ],
                          onTap: () => appState.navigateTo(AppScreen.organizations),
                        ),
                      ),
                    ],
                  )
                : Column(
                    children: [
                      _buildOrgCard(
                        icon: Icons.account_balance_outlined,
                        badge: "FOR UNIVERSITIES",
                        title: "Campus Placement & Student Readiness",
                        description:
                            "Empower university placement officers with cohort analytics, batch resume verification, and corporate recruiter pipelines.",
                        points: [
                          "Cohort-wide ATS diagnostic benchmarks",
                          "One-click corporate campus drive export",
                          "AI placement cell automation",
                        ],
                        onTap: () => appState.navigateTo(AppScreen.organizations),
                      ),
                      AppSpacing.v24,
                      _buildOrgCard(
                        icon: Icons.business_rounded,
                        badge: "FOR ENTERPRISES",
                        title: "Workforce Intelligence & Talent Mobility",
                        description:
                            "Understand organizational skill gaps and retain top performers with automated internal mobility pathways.",
                        points: [
                          "Enterprise workforce skill ontology & graph",
                          "Internal role mobility & succession modeling",
                          "SOC2 Type II & Single Sign-On (SSO)",
                        ],
                        onTap: () => appState.navigateTo(AppScreen.organizations),
                      ),
                    ],
                  ),
          ],
        ),
      ),
    );
  }

  Widget _buildOrgCard({
    required IconData icon,
    required String badge,
    required String title,
    required String description,
    required List<String> points,
    required VoidCallback onTap,
  }) {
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
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedMd,
                ),
                child: Icon(icon, color: AppColors.primaryBurgundy, size: 22),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.softSurface,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.border),
                ),
                child: Text(
                  badge,
                  style: GoogleFonts.inter(
                    fontSize: 10.5,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                    color: AppColors.textSecondary,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v20,
          Text(
            title,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 19,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v10,
          Text(
            description,
            style: GoogleFonts.inter(
              fontSize: 13.5,
              height: 1.5,
              color: AppColors.textSecondary,
            ),
          ),
          AppSpacing.v20,
          ...points.map((p) {
            return Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Row(
                children: [
                  const Icon(Icons.check_circle_rounded, size: 15, color: AppColors.primaryBurgundy),
                  AppSpacing.h8,
                  Expanded(
                    child: Text(
                      p,
                      style: GoogleFonts.inter(
                        fontSize: 13,
                        fontWeight: FontWeight.w500,
                        color: AppColors.textPrimary,
                      ),
                    ),
                  ),
                ],
              ),
            );
          }),
          AppSpacing.v24,
          AppButton.secondary(
            text: "Request Institutional Demo",
            isFullWidth: true,
            onPressed: onTap,
          ),
        ],
      ),
    );
  }
}
