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

class ResumeBuilderShowcaseSection extends StatefulWidget {
  const ResumeBuilderShowcaseSection({super.key});

  @override
  State<ResumeBuilderShowcaseSection> createState() => _ResumeBuilderShowcaseSectionState();
}

class _ResumeBuilderShowcaseSectionState extends State<ResumeBuilderShowcaseSection> {
  int _selectedStep = 0;

  final List<_WorkflowStep> _steps = [
    _WorkflowStep(
      number: "01",
      title: "ATS-Engineered Templates",
      description: "Tested against Greenhouse, Workday, Taleo, and Lever with 99.8% parser readability.",
      icon: Icons.grid_view_rounded,
    ),
    _WorkflowStep(
      number: "02",
      title: "AI Bullet Optimization",
      description: "Automatically transform passive task descriptions into quantified, high-impact achievements.",
      icon: Icons.auto_awesome_rounded,
    ),
    _WorkflowStep(
      number: "03",
      title: "Real-Time Keyword Alignment",
      description: "Sync your resume against any target job description to eliminate critical skill gaps.",
      icon: Icons.sync_alt_rounded,
    ),
    _WorkflowStep(
      number: "04",
      title: "Instant Scoring & Diagnostics",
      description: "Receive instant feedback across Content, Formatting, Keywords, and Role Alignment.",
      icon: Icons.fact_check_outlined,
    ),
  ];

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
            // Header
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.burgundyTint,
                borderRadius: AppSpacing.roundedPill,
              ),
              child: Text(
                "PRECISION RESUME ARCHITECTURE",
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
              "How Hirevix Builds Unstoppable Resumes",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 600),
              child: Text(
                "Every line of your resume is calibrated against modern applicant tracking systems and senior hiring manager rubrics.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Content Split
            isDesktop
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        flex: 5,
                        child: Column(
                          children: _steps.asMap().entries.map((entry) {
                            final idx = entry.key;
                            final step = entry.value;
                            return _StepTile(
                              step: step,
                              isSelected: _selectedStep == idx,
                              onTap: () => setState(() => _selectedStep = idx),
                            );
                          }).toList(),
                        ),
                      ),
                      AppSpacing.h40,
                      Expanded(
                        flex: 6,
                        child: _buildShowcaseDisplay(appState),
                      ),
                    ],
                  )
                : Column(
                    children: [
                      ..._steps.asMap().entries.map((entry) {
                        final idx = entry.key;
                        final step = entry.value;
                        return _StepTile(
                          step: step,
                          isSelected: _selectedStep == idx,
                          onTap: () => setState(() => _selectedStep = idx),
                        );
                      }),
                      AppSpacing.v32,
                      _buildShowcaseDisplay(appState),
                    ],
                  ),
          ],
        ),
      ),
    );
  }

  Widget _buildShowcaseDisplay(AppState appState) {
    return Container(
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.warmWhite,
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
                "LIVE EDITOR WORKSPACE",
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
                  border: Border.all(color: AppColors.successBorder),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.check_circle_rounded, size: 12, color: AppColors.success),
                    AppSpacing.h4,
                    Text(
                      "98/100 ATS Parsable",
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: AppColors.success,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          AppSpacing.v20,

          // Interactive Snippet Display
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: AppSpacing.roundedLg,
              border: Border.all(color: AppColors.borderLight),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      "SUMMARY CALIBRATION",
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: AppColors.textTertiary,
                      ),
                    ),
                    Text(
                      "Generated via Gemini 1.5 Pro",
                      style: GoogleFonts.inter(fontSize: 11, color: AppColors.textTertiary),
                    ),
                  ],
                ),
                AppSpacing.v10,
                Text(
                  "\"High-velocity Full Stack Architect with 6+ years orchestrating distributed microservices, scalable Flutter/React frontends, and low-latency inference pipelines. Reduced cloud latency by 38% while scaling SaaS architectures to 2.4M monthly active users.\"",
                  style: GoogleFonts.inter(
                    fontSize: 13.5,
                    height: 1.55,
                    fontStyle: FontStyle.italic,
                    color: AppColors.textPrimary,
                  ),
                ),
              ],
            ),
          ),
          AppSpacing.v24,

          // Feature Checklist
          Column(
            children: const [
              _FeatureCheckItem(text: "Single-click export to PDF, Word (DOCX), and Plain Text"),
              _FeatureCheckItem(text: "Dynamic typography, line spacing, and margin controls"),
              _FeatureCheckItem(text: "Drag-and-drop section reordering with auto page-fit"),
            ],
          ),
          AppSpacing.v28,

          AppButton.primary(
            text: "Launch Full Resume Builder",
            isFullWidth: true,
            icon: Icons.open_in_new_rounded,
            onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
          ),
        ],
      ),
    );
  }
}

class _WorkflowStep {
  final String number;
  final String title;
  final String description;
  final IconData icon;

  _WorkflowStep({
    required this.number,
    required this.title,
    required this.description,
    required this.icon,
  });
}

class _StepTile extends StatelessWidget {
  final _WorkflowStep step;
  final bool isSelected;
  final VoidCallback onTap;

  const _StepTile({
    required this.step,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: isSelected ? AppColors.burgundyTint : AppColors.white,
          borderRadius: AppSpacing.roundedLg,
          border: Border.all(
            color: isSelected ? AppColors.primaryBurgundy : AppColors.border,
            width: isSelected ? 1.5 : 1,
          ),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 36,
              height: 36,
              decoration: BoxDecoration(
                color: isSelected ? AppColors.primaryBurgundy : AppColors.softSurface,
                borderRadius: AppSpacing.roundedSm,
              ),
              child: Center(
                child: Text(
                  step.number,
                  style: GoogleFonts.jetBrainsMono(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: isSelected ? AppColors.textInverse : AppColors.primaryBurgundy,
                  ),
                ),
              ),
            ),
            AppSpacing.h16,
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    step.title,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: isSelected ? AppColors.primaryBurgundy : AppColors.textPrimary,
                    ),
                  ),
                  AppSpacing.v4,
                  Text(
                    step.description,
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      height: 1.45,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _FeatureCheckItem extends StatelessWidget {
  final String text;

  const _FeatureCheckItem({required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        children: [
          const Icon(Icons.check_rounded, size: 16, color: AppColors.primaryBurgundy),
          AppSpacing.h10,
          Expanded(
            child: Text(
              text,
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
  }
}
