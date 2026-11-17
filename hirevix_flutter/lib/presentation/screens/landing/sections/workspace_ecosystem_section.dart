import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../state/app_state.dart';
import '../../../widgets/cards/app_cards.dart';

class WorkspaceEcosystemSection extends StatelessWidget {
  const WorkspaceEcosystemSection({super.key});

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
            // Section Header
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.burgundyTint,
                borderRadius: AppSpacing.roundedPill,
              ),
              child: Text(
                "ONE UNIFIED ECOSYSTEM",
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
              "Six Intelligent Pillars. Zero Fragmented Tools.",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 640),
              child: Text(
                "Stop switching between disjointed resume builders, job boards, and interview sites. Hirevix synchronizes your entire career lifecycle into one continuous loop.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // 6 Grid Cards
            LayoutBuilder(
              builder: (context, constraints) {
                final double width = constraints.maxWidth;
                final int crossAxisCount = width > 1024 ? 3 : (width > 680 ? 2 : 1);
                final double itemWidth = (width - ((crossAxisCount - 1) * 24)) / crossAxisCount;

                return Wrap(
                  spacing: 24,
                  runSpacing: 24,
                  children: [
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.edit_document,
                        title: "Resume AI Studio",
                        description: "ATS-optimized document generation with real-time keyword parsing and multi-format export.",
                        tag: "CORE ENGINE",
                        onTap: () => appState.navigateTo(AppScreen.resumeBuilder),
                      ),
                    ),
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.analytics_outlined,
                        title: "ATS Diagnostic Lab",
                        description: "Detailed 88-point diagnostic scan identifying missing competencies, formatting errors, and impact scores.",
                        tag: "DIAGNOSTICS",
                        onTap: () => appState.navigateTo(AppScreen.resumeAnalyzer),
                      ),
                    ),
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.work_outline_rounded,
                        title: "Predictive Job Intelligence",
                        description: "Smart match matching algorithms pairing your profile directly with vetted enterprise requisitions.",
                        tag: "MATCHING",
                        onTap: () => appState.navigateTo(AppScreen.jobs),
                      ),
                    ),
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.route_outlined,
                        title: "Career Path Trajectory",
                        description: "Interactive visual milestones mapping each engineering step from Mid-Level to Principal Architect.",
                        tag: "TRAJECTORY",
                        onTap: () => appState.navigateTo(AppScreen.careerPath),
                      ),
                    ),
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.videocam_outlined,
                        title: "Mock Interview Arena",
                        description: "Voice and text-based technical simulations evaluated across strict communication and technical rubrics.",
                        tag: "PRACTICE",
                        onTap: () => appState.navigateTo(AppScreen.interview),
                      ),
                    ),
                    ConstrainedBox(
                      constraints: BoxConstraints(minWidth: itemWidth, maxWidth: itemWidth, minHeight: 240),
                      child: FeaturePillarCard(
                        icon: Icons.business_rounded,
                        title: "Enterprise & Campus Hub",
                        description: "Placement cell management and enterprise workforce talent intelligence for colleges and corporations.",
                        tag: "ORGANIZATIONS",
                        onTap: () => appState.navigateTo(AppScreen.organizations),
                      ),
                    ),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
