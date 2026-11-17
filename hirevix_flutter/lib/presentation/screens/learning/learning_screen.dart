import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../widgets/buttons/app_buttons.dart';

class LearningScreen extends StatelessWidget {
  const LearningScreen({super.key});

  @override
  Widget build(BuildContext context) {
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
                "Learning Hub & Skill Development",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Curated, enterprise-vetted courses and hands-on architecture labs customized to close your verified skill gaps.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Current Active Milestone Banner
              Container(
                padding: const EdgeInsets.all(28),
                decoration: BoxDecoration(
                  gradient: AppColors.burgundyHeroGradient,
                  borderRadius: AppSpacing.roundedXl,
                  boxShadow: AppShadows.burgundyGlow,
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: AppColors.white.withOpacity(0.15),
                              borderRadius: AppSpacing.roundedPill,
                            ),
                            child: Text(
                              "CURRENT TRACK: LEAD DISTRIBUTED SYSTEMS ARCHITECT",
                              style: GoogleFonts.inter(fontSize: 10.5, fontWeight: FontWeight.w700, color: AppColors.white),
                            ),
                          ),
                          AppSpacing.v12,
                          Text(
                            "Mastering High-Throughput Event Streaming with Kafka & Go",
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 20,
                              fontWeight: FontWeight.w800,
                              color: AppColors.white,
                            ),
                          ),
                          AppSpacing.v6,
                          Text(
                            "Module 4 of 6 • 68% Completed • Estimated completion in 5 days",
                            style: GoogleFonts.inter(fontSize: 13, color: AppColors.warmWhite.withOpacity(0.8)),
                          ),
                        ],
                      ),
                    ),
                    if (isDesktop) ...[
                      AppSpacing.h24,
                      AppButton(
                        text: "Resume Lesson",
                        size: AppButtonSize.md,
                        icon: Icons.play_arrow_rounded,
                        onPressed: () {},
                      ),
                    ],
                  ],
                ),
              ),
              AppSpacing.v36,

              // Curated Pathways Grid
              Text("RECOMMENDED PATHWAYS FOR YOUR TARGET LEVEL", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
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
                        child: _CourseCard(
                          title: "AWS Certified Solutions Architect — Pro",
                          provider: "Official AWS Cloud Hub",
                          level: "Advanced",
                          duration: "32 Hours",
                          tag: "CERTIFICATION",
                          rating: "4.9 (12.4K)",
                        ),
                      ),
                      SizedBox(
                        width: itemWidth,
                        child: _CourseCard(
                          title: "Production Kubernetes & Service Meshes",
                          provider: "Cloud Native Computing Foundation",
                          level: "Advanced",
                          duration: "24 Hours",
                          tag: "INFRASTRUCTURE",
                          rating: "4.8 (8.1K)",
                        ),
                      ),
                      SizedBox(
                        width: itemWidth,
                        child: _CourseCard(
                          title: "Generative AI Systems & Speculative Decoding",
                          provider: "Deep Learning Labs",
                          level: "Intermediate",
                          duration: "18 Hours",
                          tag: "AI / ML",
                          rating: "4.9 (14.2K)",
                        ),
                      ),
                    ],
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _CourseCard extends StatelessWidget {
  final String title;
  final String provider;
  final String level;
  final String duration;
  final String tag;
  final String rating;

  const _CourseCard({
    required this.title,
    required this.provider,
    required this.level,
    required this.duration,
    required this.tag,
    required this.rating,
  });

  @override
  Widget build(BuildContext context) {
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
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(color: AppColors.burgundyTint, borderRadius: AppSpacing.roundedPill),
                child: Text(tag, style: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
              ),
              Row(
                children: [
                  const Icon(Icons.star_rounded, size: 14, color: AppColors.goldAccent),
                  AppSpacing.h4,
                  Text(rating, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                ],
              ),
            ],
          ),
          AppSpacing.v16,
          Text(
            title,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 15.5,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v4,
          Text(provider, style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary)),
          AppSpacing.v16,
          Row(
            children: [
              Text("$level • $duration", style: GoogleFonts.inter(fontSize: 12, color: AppColors.textSecondary)),
            ],
          ),
          AppSpacing.v20,
          AppButton.secondary(
            text: "Enroll Pathway",
            size: AppButtonSize.sm,
            isFullWidth: true,
            onPressed: () {},
          ),
        ],
      ),
    );
  }
}
