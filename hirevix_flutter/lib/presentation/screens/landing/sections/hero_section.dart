import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../state/app_state.dart';
import '../../../../state/resume_state.dart';
import '../../../widgets/buttons/app_buttons.dart';
import '../../../widgets/inputs/app_inputs.dart';

class HeroSection extends StatefulWidget {
  const HeroSection({super.key});

  @override
  State<HeroSection> createState() => _HeroSectionState();
}

class _HeroSectionState extends State<HeroSection> {
  int _activeTab = 0; // 0: Preview, 1: AI Diagnostics, 2: Formatting

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 72 : 40,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: isDesktop
            ? Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Expanded(
                    flex: 11,
                    child: _buildHeroCopy(appState),
                  ),
                  AppSpacing.h48,
                  Expanded(
                    flex: 13,
                    child: _buildInteractiveProductPreview(),
                  ),
                ],
              )
            : Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildHeroCopy(appState),
                  AppSpacing.v40,
                  _buildInteractiveProductPreview(),
                ],
              ),
      ),
    );
  }

  Widget _buildHeroCopy(AppState appState) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // AI Badge
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
          decoration: BoxDecoration(
            color: AppColors.burgundyTint,
            borderRadius: AppSpacing.roundedPill,
            border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.2)),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.auto_awesome_rounded, size: 14, color: AppColors.primaryBurgundy),
              AppSpacing.h8,
              Text(
                "HIREVIX 3.0 • CAREER INTELLIGENCE",
                style: GoogleFonts.inter(
                  fontSize: 11.5,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.6,
                  color: AppColors.primaryBurgundy,
                ),
              ),
            ],
          ),
        ),
        AppSpacing.v20,

        // Headline
        RichText(
          text: TextSpan(
            style: AppTypography.displayL,
            children: const [
              TextSpan(text: "Build the career you're "),
              TextSpan(
                text: "capable of.",
                style: TextStyle(color: AppColors.primaryBurgundy),
              ),
            ],
          ),
        ),
        AppSpacing.v20,

        // Subtitle
        Text(
          "Unite real-time resume synthesis, predictive job matching, mock interview simulations, and workforce intelligence into one cohesive career engine.",
          style: AppTypography.bodyL,
        ),
        AppSpacing.v32,

        // CTAs
        Wrap(
          spacing: 16,
          runSpacing: 12,
          children: [
            AppButton.primary(
              text: "Create Your Resume",
              size: AppButtonSize.lg,
              icon: Icons.edit_document,
              onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
            ),
            AppButton.secondary(
              text: "Explore Hirevix",
              size: AppButtonSize.lg,
              trailingIcon: Icons.arrow_forward_rounded,
              onPressed: () => appState.navigateTo(AppScreen.jobs),
            ),
          ],
        ),
        AppSpacing.v28,

        // Metric proof items
        Row(
          children: [
            const Icon(Icons.verified_user_outlined, size: 16, color: AppColors.success),
            AppSpacing.h8,
            Flexible(
              child: Text(
                "No credit card required  •  Fortune 500 ATS compliant",
                style: GoogleFonts.inter(
                  fontSize: 13,
                  fontWeight: FontWeight.w500,
                  color: AppColors.textSecondary,
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildInteractiveProductPreview() {
    final resumeState = Provider.of<ResumeState>(context);
    final resume = resumeState.resume;

    return Container(
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border, width: 1.5),
        boxShadow: AppShadows.cardHover,
      ),
      child: Column(
        children: [
          // Browser / Editor Window Chrome Header
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: const BoxDecoration(
              color: AppColors.softSurface,
              borderRadius: BorderRadius.vertical(top: Radius.circular(18)),
              border: Border(bottom: BorderSide(color: AppColors.border)),
            ),
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  // Window dots
                  Row(
                    children: [
                      Container(width: 10, height: 10, decoration: const BoxDecoration(color: Color(0xFFED6A5E), shape: BoxShape.circle)),
                      AppSpacing.h6,
                      Container(width: 10, height: 10, decoration: const BoxDecoration(color: Color(0xFFF5BF4F), shape: BoxShape.circle)),
                      AppSpacing.h6,
                      Container(width: 10, height: 10, decoration: const BoxDecoration(color: Color(0xFF61C554), shape: BoxShape.circle)),
                    ],
                  ),
                  AppSpacing.h16,
                  // Tab selectors
                  _PreviewTabItem(
                    title: "Live Document",
                    isActive: _activeTab == 0,
                    onTap: () => setState(() => _activeTab = 0),
                  ),
                  _PreviewTabItem(
                    title: "ATS Diagnostics",
                    isActive: _activeTab == 1,
                    badge: "88/100",
                    onTap: () => setState(() => _activeTab = 1),
                  ),
                  AppSpacing.h24,
                  AppBadge.burgundy("AI COPILOT ON", icon: Icons.auto_awesome_rounded),
                ],
              ),
            ),
          ),

          // Main Interactive Body
          Padding(
            padding: const EdgeInsets.all(24),
            child: _activeTab == 0
                ? Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Resume Document Header
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            width: 44,
                            height: 44,
                            decoration: const BoxDecoration(
                              color: AppColors.primaryBurgundy,
                              borderRadius: AppSpacing.roundedSm,
                            ),
                            child: Center(
                              child: Text(
                                "AV",
                                style: GoogleFonts.inter(
                                  fontSize: 16,
                                  fontWeight: FontWeight.w700,
                                  color: AppColors.textInverse,
                                ),
                              ),
                            ),
                          ),
                          AppSpacing.h14,
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  resume.fullName,
                                  style: GoogleFonts.plusJakartaSans(
                                    fontSize: 18,
                                    fontWeight: FontWeight.w800,
                                    color: AppColors.textPrimary,
                                  ),
                                ),
                                Text(
                                  resume.targetRole,
                                  style: GoogleFonts.inter(
                                    fontSize: 13,
                                    fontWeight: FontWeight.w600,
                                    color: AppColors.primaryBurgundy,
                                  ),
                                ),
                                Text(
                                  "${resume.location} • ${resume.email}",
                                  style: GoogleFonts.inter(
                                    fontSize: 12,
                                    color: AppColors.textTertiary,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          // ATS Score Circle
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                            decoration: BoxDecoration(
                              color: AppColors.burgundyTint,
                              borderRadius: AppSpacing.roundedMd,
                              border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                            ),
                            child: Column(
                              children: [
                                Text(
                                  "${resume.atsScore}",
                                  style: GoogleFonts.plusJakartaSans(
                                    fontSize: 20,
                                    fontWeight: FontWeight.w800,
                                    color: AppColors.primaryBurgundy,
                                  ),
                                ),
                                Text(
                                  "ATS SCORE",
                                  style: GoogleFonts.inter(
                                    fontSize: 9.5,
                                    fontWeight: FontWeight.w700,
                                    color: AppColors.primaryBurgundy,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                      AppSpacing.v16,
                      const Divider(color: AppColors.borderLight),
                      AppSpacing.v12,

                      // Experience Highlight with AI bullet suggestion
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            "WORK EXPERIENCE",
                            style: GoogleFonts.inter(
                              fontSize: 11,
                              fontWeight: FontWeight.w700,
                              letterSpacing: 0.8,
                              color: AppColors.textTertiary,
                            ),
                          ),
                          AppSpacing.h12,
                          Flexible(
                            child: Text(
                              "Apex Cloud Technologies • Lead Systems Architect",
                              style: GoogleFonts.inter(
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                color: AppColors.textPrimary,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                      AppSpacing.v10,

                      // Highlighted Bullet with interactive AI Rephrase trigger
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppColors.burgundyTint.withOpacity(0.6),
                          borderRadius: AppSpacing.roundedMd,
                          border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Icon(Icons.check_circle_rounded, size: 16, color: AppColors.primaryBurgundy),
                                AppSpacing.h8,
                                Expanded(
                                  child: Text(
                                    resume.experiences[0].bullets[0],
                                    style: GoogleFonts.inter(
                                      fontSize: 12.5,
                                      height: 1.45,
                                      color: AppColors.textPrimary,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            AppSpacing.v8,
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  "+14% ATS impact detected",
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: AppColors.success,
                                  ),
                                ),
                                InkWell(
                                  onTap: () => resumeState.aiEnhanceBullet(0, 0),
                                  child: Row(
                                    children: [
                                      const Icon(Icons.auto_awesome_rounded, size: 13, color: AppColors.primaryBurgundy),
                                      AppSpacing.h4,
                                      Text(
                                        resumeState.isAIEnhancing ? "Enhancing..." : "AI Rephrase with Metrics",
                                        style: GoogleFonts.inter(
                                          fontSize: 11.5,
                                          fontWeight: FontWeight.w700,
                                          color: AppColors.primaryBurgundy,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                      AppSpacing.v12,

                      // Skills tags preview
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: resume.skills.take(5).map((s) {
                          return Container(
                            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                            decoration: BoxDecoration(
                              color: AppColors.softSurface,
                              borderRadius: AppSpacing.roundedSm,
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Text(
                              s,
                              style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textPrimary),
                            ),
                          );
                        }).toList(),
                      ),
                    ],
                  )
                : Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "ATS Diagnostic Breakdown (Silicon Architect)",
                        style: GoogleFonts.plusJakartaSans(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          color: AppColors.textPrimary,
                        ),
                      ),
                      AppSpacing.v16,
                      _ScoreBar(label: "Quantified Business Metrics", score: 94),
                      AppSpacing.v10,
                      _ScoreBar(label: "Cloud Architecture Skills Match", score: 88),
                      AppSpacing.v10,
                      _ScoreBar(label: "Executive Summary Impact", score: 91),
                      AppSpacing.v10,
                      _ScoreBar(label: "Fortune 500 ATS Heading Parse", score: 98),
                    ],
                  ),
          ),
        ],
      ),
    );
  }
}

class _PreviewTabItem extends StatelessWidget {
  final String title;
  final bool isActive;
  final String? badge;
  final VoidCallback onTap;

  const _PreviewTabItem({
    required this.title,
    required this.isActive,
    this.badge,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        margin: const EdgeInsets.only(right: 6),
        decoration: BoxDecoration(
          color: isActive ? AppColors.white : Colors.transparent,
          borderRadius: AppSpacing.roundedSm,
          border: isActive ? Border.all(color: AppColors.border) : null,
        ),
        child: Row(
          children: [
            Text(
              title,
              style: GoogleFonts.inter(
                fontSize: 12,
                fontWeight: isActive ? FontWeight.w600 : FontWeight.w500,
                color: isActive ? AppColors.primaryBurgundy : AppColors.textSecondary,
              ),
            ),
            if (badge != null) ...[
              AppSpacing.h6,
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(
                  color: AppColors.burgundySurface,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  badge!,
                  style: GoogleFonts.inter(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _ScoreBar extends StatelessWidget {
  final String label;
  final int score;

  const _ScoreBar({required this.label, required this.score});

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
              style: GoogleFonts.inter(fontSize: 12.5, color: AppColors.textSecondary),
            ),
            Text(
              "$score%",
              style: GoogleFonts.inter(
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
            backgroundColor: AppColors.borderLight,
            valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primaryBurgundy),
          ),
        ),
      ],
    );
  }
}
