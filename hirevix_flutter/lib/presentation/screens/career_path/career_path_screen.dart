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

class CareerPathScreen extends StatefulWidget {
  const CareerPathScreen({super.key});

  @override
  State<CareerPathScreen> createState() => _CareerPathScreenState();
}

class _CareerPathScreenState extends State<CareerPathScreen> {
  int _selectedStageIndex = 1;

  final List<_CareerStageFull> _stages = [
    _CareerStageFull(
      role: "Senior Software Engineer",
      level: "IC4",
      status: "CURRENT BASELINE",
      timeline: "Past 2 Years",
      salaryRange: "\$145,000 — \$175,000",
      description: "Full ownership of frontend/backend features, unit testing, and team sprint execution.",
      masteredSkills: ["React & Flutter", "Go Microservices", "PostgreSQL", "Docker", "REST APIs"],
      targetSkills: [],
      milestones: [
        "Led rewrite of customer onboarding flow reducing bounce by 22%",
        "Mentored 2 junior engineers and established automated linting rules",
      ],
      isAchieved: true,
    ),
    _CareerStageFull(
      role: "Lead Systems Architect",
      level: "IC5",
      status: "ACTIVE TARGET",
      timeline: "Next 6 — 12 Months",
      salaryRange: "\$185,000 — \$230,000",
      description: "Cross-service architecture design, low-latency telemetry pipelines, and cloud cost governance.",
      masteredSkills: ["Distributed Kafka", "Multi-tenant SaaS Architecture", "AWS Infrastructure", "FastAPI"],
      targetSkills: ["Kubernetes Cluster Scaling", "LLM Inference Optimizations", "High-Throughput gRPC"],
      milestones: [
        "Architect real-time event streaming pipeline processing 140M daily events",
        "Achieve AWS Certified Solutions Architect — Professional certification",
        "Lead cross-functional RFC on zero-downtime database shard migrations",
      ],
      isActiveTarget: true,
    ),
    _CareerStageFull(
      role: "Principal Systems Director",
      level: "IC6 / M2",
      status: "LONG-TERM HORIZON",
      timeline: "2 — 4 Years",
      salaryRange: "\$260,000 — \$340,000+",
      description: "Organization-wide technical strategy, executive buy-in, budget allocations, and hiring strategy.",
      masteredSkills: [],
      targetSkills: ["Org Architecture Strategy", "Board-level Technology Presentations", "Multi-Region Disaster Recovery", "Vendor Contract Ownership"],
      milestones: [
        "Drive organization transition to sovereign AI model serving infrastructure",
        "Manage 40+ engineering headcount across 4 distributed global squads",
      ],
      isFuture: true,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);
    final selectedStage = _stages[_selectedStageIndex];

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
              Text(
                "Career Path & Trajectory Modeling",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Map each milestone, skill requirement, and compensation bracket from your current role to Principal Executive positions.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Horizontal Timeline Progression Bar
              _buildTimelineProgress(isDesktop),
              AppSpacing.v32,

              // Stage Detailed Focus Card
              _buildStageDetailCard(selectedStage, appState),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTimelineProgress(bool isDesktop) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.subtle,
      ),
      child: isDesktop
          ? Row(
              children: _stages.asMap().entries.map((entry) {
                final idx = entry.key;
                final stage = entry.value;
                final isSelected = _selectedStageIndex == idx;

                return Expanded(
                  child: GestureDetector(
                    onTap: () => setState(() => _selectedStageIndex = idx),
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      margin: const EdgeInsets.symmetric(horizontal: 6),
                      decoration: BoxDecoration(
                        color: isSelected ? AppColors.burgundyTint : Colors.transparent,
                        borderRadius: AppSpacing.roundedLg,
                        border: Border.all(
                          color: isSelected ? AppColors.primaryBurgundy : AppColors.borderLight,
                          width: isSelected ? 1.5 : 1,
                        ),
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
                                  color: stage.isAchieved
                                      ? AppColors.successBg
                                      : (stage.isActiveTarget ? AppColors.primaryBurgundy : AppColors.softSurface),
                                  borderRadius: AppSpacing.roundedPill,
                                ),
                                child: Text(
                                  stage.level,
                                  style: GoogleFonts.inter(
                                    fontSize: 10,
                                    fontWeight: FontWeight.w700,
                                    color: stage.isActiveTarget ? AppColors.white : (stage.isAchieved ? AppColors.success : AppColors.textTertiary),
                                  ),
                                ),
                              ),
                              Text(stage.timeline, style: GoogleFonts.inter(fontSize: 11, color: AppColors.textTertiary)),
                            ],
                          ),
                          AppSpacing.v10,
                          Text(
                            stage.role,
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                              color: isSelected ? AppColors.primaryBurgundy : AppColors.textPrimary,
                            ),
                          ),
                          AppSpacing.v4,
                          Text(
                            stage.salaryRange,
                            style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.primaryBurgundy),
                          ),
                        ],
                      ),
                    ),
                  ),
                );
              }).toList(),
            )
          : Column(
              children: _stages.asMap().entries.map((entry) {
                final idx = entry.key;
                final stage = entry.value;
                final isSelected = _selectedStageIndex == idx;

                return Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: ListTile(
                    selected: isSelected,
                    selectedTileColor: AppColors.burgundyTint,
                    shape: RoundedRectangleBorder(borderRadius: AppSpacing.roundedMd),
                    title: Text(stage.role, style: GoogleFonts.inter(fontWeight: FontWeight.w700)),
                    subtitle: Text("${stage.level} • ${stage.salaryRange}"),
                    trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 14),
                    onTap: () => setState(() => _selectedStageIndex = idx),
                  ),
                );
              }).toList(),
            ),
    );
  }

  Widget _buildStageDetailCard(_CareerStageFull stage, AppState appState) {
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
              Text(
                "${stage.role.toUpperCase()} • ${stage.level}",
                style: GoogleFonts.inter(
                  fontSize: 12,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 0.8,
                  color: AppColors.primaryBurgundy,
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  stage.status,
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v16,
          Text(
            stage.description,
            style: GoogleFonts.inter(fontSize: 14.5, height: 1.55, color: AppColors.textPrimary),
          ),
          AppSpacing.v24,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v20,

          // Target Milestones
          Text("PROMOTION & IMPACT MILESTONES", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
          AppSpacing.v12,
          ...stage.milestones.map((m) {
            return Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.check_circle_outline_rounded, size: 16, color: AppColors.primaryBurgundy),
                  AppSpacing.h10,
                  Expanded(child: Text(m, style: GoogleFonts.inter(fontSize: 13.5, color: AppColors.textPrimary))),
                ],
              ),
            );
          }),
          AppSpacing.v24,

          // Target Skills to Unlock
          if (stage.targetSkills.isNotEmpty) ...[
            Text("CRITICAL SKILLS REQUIRED FOR ADVANCEMENT", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
            AppSpacing.v10,
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: stage.targetSkills.map((s) {
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    color: AppColors.burgundyTint,
                    borderRadius: AppSpacing.roundedPill,
                    border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                  ),
                  child: Text(s, style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: AppColors.primaryBurgundy)),
                );
              }).toList(),
            ),
            AppSpacing.v24,
          ],

          // Actions
          Wrap(
            spacing: 12,
            children: [
              AppButton.primary(
                text: "View Matching Senior Requisitions",
                icon: Icons.work_outline_rounded,
                onPressed: () => appState.navigateTo(AppScreen.jobs),
              ),
              AppButton.secondary(
                text: "Diagnose Skill Gap",
                icon: Icons.compare_arrows_rounded,
                onPressed: () => appState.navigateTo(AppScreen.skillGap),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _CareerStageFull {
  final String role;
  final String level;
  final String status;
  final String timeline;
  final String salaryRange;
  final String description;
  final List<String> masteredSkills;
  final List<String> targetSkills;
  final List<String> milestones;
  final bool isAchieved;
  final bool isActiveTarget;
  final bool isFuture;

  _CareerStageFull({
    required this.role,
    required this.level,
    required this.status,
    required this.timeline,
    required this.salaryRange,
    required this.description,
    required this.masteredSkills,
    required this.targetSkills,
    required this.milestones,
    this.isAchieved = false,
    this.isActiveTarget = false,
    this.isFuture = false,
  });
}
