import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../data/models/job_model.dart';
import '../../../../state/app_state.dart';
import '../../../widgets/buttons/app_buttons.dart';

class JobIntelligenceSection extends StatelessWidget {
  const JobIntelligenceSection({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);
    final jobs = JobModel.mockJobs().take(3).toList();

    return Container(
      color: AppColors.white,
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
                "PREDICTIVE MATCH ENGINE",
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
              "Jobs That Match Your Actual Capabilities",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 620),
              child: Text(
                "We don't crawl spam boards. Hirevix matches your verified skill graph and target salary directly to verified enterprise openings with real match percentages.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v48,

            // Job Cards
            LayoutBuilder(
              builder: (context, constraints) {
                final double width = constraints.maxWidth;
                final int crossAxisCount = width > 1024 ? 3 : (width > 680 ? 2 : 1);
                final double itemWidth = (width - ((crossAxisCount - 1) * 24)) / crossAxisCount;

                return Wrap(
                  spacing: 24,
                  runSpacing: 24,
                  children: jobs.map((job) {
                    return SizedBox(
                      width: itemWidth,
                      child: _FeaturedJobCard(
                        job: job,
                        onViewJob: () => appState.navigateTo(AppScreen.jobs),
                      ),
                    );
                  }).toList(),
                );
              },
            ),
            AppSpacing.v40,

            AppButton.secondary(
              text: "Search All 14,000+ Active Roles",
              trailingIcon: Icons.arrow_forward_rounded,
              onPressed: () => appState.navigateTo(AppScreen.jobs),
            ),
          ],
        ),
      ),
    );
  }
}

class _FeaturedJobCard extends StatefulWidget {
  final JobModel job;
  final VoidCallback onViewJob;

  const _FeaturedJobCard({required this.job, required this.onViewJob});

  @override
  State<_FeaturedJobCard> createState() => _FeaturedJobCardState();
}

class _FeaturedJobCardState extends State<_FeaturedJobCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final job = widget.job;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onViewJob,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 180),
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: AppSpacing.roundedLg,
            border: Border.all(
              color: _isHovered ? AppColors.primaryBurgundy : AppColors.border,
              width: _isHovered ? 1.5 : 1,
            ),
            boxShadow: _isHovered ? AppShadows.cardHover : AppShadows.card,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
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
                        ),
                        child: Text(
                          "${job.matchScore}% MATCH",
                          style: GoogleFonts.inter(
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            color: AppColors.primaryBurgundy,
                          ),
                        ),
                      ),
                      Text(
                        job.postedTime,
                        style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                      ),
                    ],
                  ),
                  AppSpacing.v16,
                  Text(
                    job.title,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 16.5,
                      fontWeight: FontWeight.w700,
                      color: AppColors.textPrimary,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  AppSpacing.v4,
                  Text(
                    "${job.company} • ${job.location}",
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w500,
                      color: AppColors.textSecondary,
                    ),
                  ),
                  AppSpacing.v12,
                  Text(
                    job.salary,
                    style: GoogleFonts.inter(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: AppColors.primaryBurgundy,
                    ),
                  ),
                  AppSpacing.v16,
                  // Skills preview
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    children: job.skills.take(3).map((s) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                        decoration: BoxDecoration(
                          color: AppColors.softSurface,
                          borderRadius: AppSpacing.roundedSm,
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Text(
                          s,
                          style: GoogleFonts.inter(fontSize: 11, color: AppColors.textSecondary),
                        ),
                      );
                    }).toList(),
                  ),
                ],
              ),
              AppSpacing.v20,
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    "View Requisition",
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: _isHovered ? AppColors.primaryBurgundy : AppColors.textPrimary,
                    ),
                  ),
                  Icon(
                    Icons.arrow_forward_rounded,
                    size: 15,
                    color: _isHovered ? AppColors.primaryBurgundy : AppColors.textPrimary,
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
