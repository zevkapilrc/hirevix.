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

class CareerPathSection extends StatefulWidget {
  const CareerPathSection({super.key});

  @override
  State<CareerPathSection> createState() => _CareerPathSectionState();
}

class _CareerPathSectionState extends State<CareerPathSection> {
  int _activeStage = 1;

  final List<_CareerStage> _stages = [
    _CareerStage(
      title: "Senior Engineer",
      timeline: "Current Baseline",
      salary: "\$150K — \$175K",
      skills: ["React & Flutter", "Go Microservices", "PostgreSQL", "Docker"],
      isCompleted: true,
    ),
    _CareerStage(
      title: "Lead Architect",
      timeline: "Target: 6—12 Months",
      salary: "\$185K — \$230K",
      skills: ["Distributed Kafka", "Multi-tenant SaaS", "AWS ECS/EKS", "System Design"],
      isCurrentTarget: true,
    ),
    _CareerStage(
      title: "Principal Director",
      timeline: "Long-term Horizon (2—4 Yrs)",
      salary: "\$250K — \$320K+",
      skills: ["Executive Strategy", "LLM Inference Infra", "Budget Ownership", "Cross-Org Alignment"],
      isFuture: true,
    ),
  ];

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
                "TRAJECTORY MAPPING",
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
              "Navigate From Where You Are to Where You Belong",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "Career advancement shouldn't be guesswork. Hirevix traces the precise competencies, projects, and milestones required to jump to your next title and tax bracket.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Trajectory Cards
            isDesktop
                ? Row(
                    children: _stages.asMap().entries.map((entry) {
                      final idx = entry.key;
                      final stage = entry.value;
                      return Expanded(
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 8),
                          child: _StageCard(
                            stage: stage,
                            isSelected: _activeStage == idx,
                            onTap: () => setState(() => _activeStage = idx),
                          ),
                        ),
                      );
                    }).toList(),
                  )
                : Column(
                    children: _stages.asMap().entries.map((entry) {
                      final idx = entry.key;
                      final stage = entry.value;
                      return Padding(
                        padding: const EdgeInsets.only(bottom: 16),
                        child: _StageCard(
                          stage: stage,
                          isSelected: _activeStage == idx,
                          onTap: () => setState(() => _activeStage = idx),
                        ),
                      );
                    }).toList(),
                  ),
            AppSpacing.v40,

            AppButton.primary(
              text: "Explore Your Interactive Career Map",
              trailingIcon: Icons.arrow_forward_rounded,
              onPressed: () => appState.navigateTo(AppScreen.careerPath),
            ),
          ],
        ),
      ),
    );
  }
}

class _CareerStage {
  final String title;
  final String timeline;
  final String salary;
  final List<String> skills;
  final bool isCompleted;
  final bool isCurrentTarget;
  final bool isFuture;

  _CareerStage({
    required this.title,
    required this.timeline,
    required this.salary,
    required this.skills,
    this.isCompleted = false,
    this.isCurrentTarget = false,
    this.isFuture = false,
  });
}

class _StageCard extends StatelessWidget {
  final _CareerStage stage;
  final bool isSelected;
  final VoidCallback onTap;

  const _StageCard({
    required this.stage,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: AppColors.white,
          borderRadius: AppSpacing.roundedLg,
          border: Border.all(
            color: stage.isCurrentTarget
                ? AppColors.primaryBurgundy
                : (isSelected ? AppColors.secondaryBurgundy : AppColors.border),
            width: stage.isCurrentTarget ? 2 : 1,
          ),
          boxShadow: stage.isCurrentTarget ? AppShadows.cardHover : AppShadows.card,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: stage.isCompleted
                        ? AppColors.successBg
                        : (stage.isCurrentTarget ? AppColors.burgundyTint : AppColors.softSurface),
                    borderRadius: AppSpacing.roundedPill,
                  ),
                  child: Text(
                    stage.isCompleted
                        ? "ACHIEVED"
                        : (stage.isCurrentTarget ? "NEXT MILESTONE" : "FUTURE"),
                    style: GoogleFonts.inter(
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      color: stage.isCompleted
                          ? AppColors.success
                          : (stage.isCurrentTarget ? AppColors.primaryBurgundy : AppColors.textTertiary),
                    ),
                  ),
                ),
                Text(
                  stage.timeline,
                  style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                ),
              ],
            ),
            AppSpacing.v16,
            Text(
              stage.title,
              style: GoogleFonts.plusJakartaSans(
                fontSize: 17,
                fontWeight: FontWeight.w700,
                color: AppColors.textPrimary,
              ),
            ),
            AppSpacing.v4,
            Text(
              stage.salary,
              style: GoogleFonts.inter(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: AppColors.primaryBurgundy,
              ),
            ),
            AppSpacing.v16,
            Text(
              "CORE COMPETENCIES",
              style: GoogleFonts.inter(
                fontSize: 10.5,
                fontWeight: FontWeight.w700,
                letterSpacing: 0.8,
                color: AppColors.textTertiary,
              ),
            ),
            AppSpacing.v8,
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: stage.skills.map((s) {
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: AppColors.softSurface,
                    borderRadius: AppSpacing.roundedSm,
                  ),
                  child: Text(
                    s,
                    style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textSecondary),
                  ),
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }
}
