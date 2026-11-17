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

class SkillGapScreen extends StatelessWidget {
  const SkillGapScreen({super.key});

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
              Text(
                "Skill Gap & Competency Analysis",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Compare your current technical competencies against Lead Systems Architect & Enterprise benchmark requirements.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Target Benchmark Selector Strip
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: AppSpacing.roundedLg,
                  border: Border.all(color: AppColors.border),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.tune_rounded, size: 20, color: AppColors.primaryBurgundy),
                        AppSpacing.h10,
                        Text(
                          "Benchmark Target: Lead Full-Stack & Cloud Systems Architect",
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                            color: AppColors.textPrimary,
                          ),
                        ),
                      ],
                    ),
                    Text(
                      "78% Readiness",
                      style: GoogleFonts.inter(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ],
                ),
              ),
              AppSpacing.v28,

              // 3 Competency Columns (Strong, Developing, Missing)
              isDesktop
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(child: _buildSkillCategoryColumn(
                          title: "Strong (Mastered)",
                          badge: "VERIFIED",
                          badgeColor: AppColors.success,
                          badgeBg: AppColors.successBg,
                          skills: [
                            "React & Next.js Architecture",
                            "Flutter & Cross-Platform UI",
                            "Go / Python Microservices",
                            "PostgreSQL Database Design",
                            "Docker Containerization",
                          ],
                        )),
                        AppSpacing.h20,
                        Expanded(child: _buildSkillCategoryColumn(
                          title: "Developing (In Progress)",
                          badge: "ACTIVE",
                          badgeColor: AppColors.warning,
                          badgeBg: AppColors.warningBg,
                          skills: [
                            "Kafka Event-Driven Architecture",
                            "AWS Multi-Region Autoscaling",
                            "Redis Distributed Caching",
                            "FastAPI Asynchronous Runtimes",
                          ],
                        )),
                        AppSpacing.h20,
                        Expanded(child: _buildSkillCategoryColumn(
                          title: "Missing (Gap to Target)",
                          badge: "GAP",
                          badgeColor: AppColors.error,
                          badgeBg: AppColors.errorBg,
                          skills: [
                            "Kubernetes Production Ingress",
                            "LLM Inference Decoupling",
                            "High-Throughput gRPC Protocols",
                            "Distributed Consensus (Raft)",
                          ],
                        )),
                      ],
                    )
                  : Column(
                      children: [
                        _buildSkillCategoryColumn(
                          title: "Strong (Mastered)",
                          badge: "VERIFIED",
                          badgeColor: AppColors.success,
                          badgeBg: AppColors.successBg,
                          skills: ["React & Next.js", "Flutter UI", "Go Microservices", "PostgreSQL"],
                        ),
                        AppSpacing.v16,
                        _buildSkillCategoryColumn(
                          title: "Developing (In Progress)",
                          badge: "ACTIVE",
                          badgeColor: AppColors.warning,
                          badgeBg: AppColors.warningBg,
                          skills: ["Kafka Event-Driven", "AWS Autoscaling", "Redis Caching"],
                        ),
                        AppSpacing.v16,
                        _buildSkillCategoryColumn(
                          title: "Missing (Gap to Target)",
                          badge: "GAP",
                          badgeColor: AppColors.error,
                          badgeBg: AppColors.errorBg,
                          skills: ["Kubernetes Ingress", "LLM Inference", "gRPC Protocols"],
                        ),
                      ],
                    ),
              AppSpacing.v32,

              // Actionable Learning Pathways
              Container(
                padding: const EdgeInsets.all(28),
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
                      "RECOMMENDED ACTION ITEMS TO CLOSE GAPS",
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                    AppSpacing.v16,
                    _RecommendationTile(
                      type: "CERTIFICATION",
                      title: "AWS Certified Solutions Architect — Professional",
                      duration: "Estimated 6 Weeks",
                      impact: "+14% Recruiter Match",
                      onAction: () => appState.navigateTo(AppScreen.learning),
                    ),
                    const Divider(height: 1, color: AppColors.borderLight),
                    _RecommendationTile(
                      type: "PROJECT LAB",
                      title: "Build a Distributed Key-Value Store with Raft in Go",
                      duration: "Estimated 20 Hours",
                      impact: "Resolves 2 Critical Missing Skills",
                      onAction: () => appState.navigateTo(AppScreen.learning),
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

  Widget _buildSkillCategoryColumn({
    required String title,
    required String badge,
    required Color badgeColor,
    required Color badgeBg,
    required List<String> skills,
  }) {
    return Container(
      padding: const EdgeInsets.all(24),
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
              Text(
                title,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                decoration: BoxDecoration(color: badgeBg, borderRadius: AppSpacing.roundedPill),
                child: Text(
                  badge,
                  style: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w700, color: badgeColor),
                ),
              ),
            ],
          ),
          AppSpacing.v16,
          ...skills.map((s) {
            return Container(
              margin: const EdgeInsets.only(bottom: 8),
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: AppColors.warmWhite,
                borderRadius: AppSpacing.roundedSm,
                border: Border.all(color: AppColors.borderLight),
              ),
              child: Row(
                children: [
                  Icon(Icons.circle, size: 6, color: badgeColor),
                  AppSpacing.h10,
                  Expanded(
                    child: Text(
                      s,
                      style: GoogleFonts.inter(
                        fontSize: 12.5,
                        fontWeight: FontWeight.w500,
                        color: AppColors.textPrimary,
                      ),
                    ),
                  ),
                ],
              ),
            );
          }),
        ],
      ),
    );
  }
}

class _RecommendationTile extends StatelessWidget {
  final String type;
  final String title;
  final String duration;
  final String impact;
  final VoidCallback onAction;

  const _RecommendationTile({
    required this.type,
    required this.title,
    required this.duration,
    required this.impact,
    required this.onAction,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      decoration: BoxDecoration(
                        color: AppColors.burgundyTint,
                        borderRadius: AppSpacing.roundedPill,
                      ),
                      child: Text(
                        type,
                        style: GoogleFonts.inter(
                          fontSize: 9.5,
                          fontWeight: FontWeight.w700,
                          color: AppColors.primaryBurgundy,
                        ),
                      ),
                    ),
                    AppSpacing.h8,
                    Text(
                      duration,
                      style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                    ),
                  ],
                ),
                AppSpacing.v6,
                Text(
                  title,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 14.5,
                    fontWeight: FontWeight.w700,
                    color: AppColors.textPrimary,
                  ),
                ),
                AppSpacing.v2,
                Text(
                  impact,
                  style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: AppColors.success),
                ),
              ],
            ),
          ),
          AppSpacing.h16,
          AppButton.secondary(
            text: "Start Path",
            size: AppButtonSize.sm,
            onPressed: onAction,
          ),
        ],
      ),
    );
  }
}
