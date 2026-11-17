import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../data/models/job_model.dart';
import '../../../state/app_state.dart';
import '../../../state/jobs_state.dart';
import '../../widgets/buttons/app_buttons.dart';
import '../../widgets/inputs/app_inputs.dart';

class JobsScreen extends StatelessWidget {
  const JobsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final jobsState = Provider.of<JobsState>(context);
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    final jobs = jobsState.jobs;
    final selectedJob = jobsState.selectedJob;

    return Scaffold(
      backgroundColor: AppColors.warmWhite,
      body: Column(
        children: [
          // Filter & Search Header
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
            decoration: const BoxDecoration(
              color: AppColors.white,
              border: Border(bottom: BorderSide(color: AppColors.border)),
            ),
            child: MaxWidthContainer(
              child: Row(
                children: [
                  Expanded(
                    child: AppSearchBar(
                      hintText: "Search engineering roles, tech stacks, or companies...",
                      onChanged: (val) => jobsState.setSearchQuery(val),
                    ),
                  ),
                  AppSpacing.h16,
                  AppFilterChip(
                    label: "Remote Only",
                    icon: Icons.wifi_rounded,
                    isSelected: jobsState.isRemoteOnly,
                    onSelected: (_) => jobsState.toggleRemoteOnly(),
                  ),
                ],
              ),
            ),
          ),

          // Master / Detail Split View
          Expanded(
            child: MaxWidthContainer(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
              child: isDesktop
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Left: Job List
                        Expanded(
                          flex: 5,
                          child: _buildJobList(jobsState, jobs),
                        ),
                        AppSpacing.h24,
                        // Right: Selected Job Details
                        Expanded(
                          flex: 7,
                          child: selectedJob == null
                              ? const Center(child: Text("Select a role to inspect details"))
                              : _buildJobDetailsCard(selectedJob, jobsState, appState),
                        ),
                      ],
                    )
                  : _buildJobList(jobsState, jobs),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildJobList(JobsState state, List<JobModel> jobs) {
    if (state.isLoading) {
      return const Center(child: CircularProgressIndicator(color: AppColors.primaryBurgundy));
    }

    if (jobs.isEmpty) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.work_off_outlined, size: 40, color: AppColors.textTertiary),
            AppSpacing.v12,
            Text("No active roles found matching your query.", style: GoogleFonts.inter(fontSize: 14, color: AppColors.textSecondary)),
          ],
        ),
      );
    }

    return ListView.separated(
      itemCount: jobs.length,
      separatorBuilder: (_, __) => const SizedBox(height: 12),
      itemBuilder: (context, index) {
        final job = jobs[index];
        final isSelected = state.selectedJob?.id == job.id;

        return _JobListItemCard(
          job: job,
          isSelected: isSelected,
          onTap: () => state.selectJob(job),
          onBookmark: () => state.toggleSaveJob(job.id),
        );
      },
    );
  }

  Widget _buildJobDetailsCard(JobModel job, JobsState jobsState, AppState appState) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.card,
      ),
      padding: const EdgeInsets.all(32),
      child: SingleChildScrollView(
        child: Column(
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
                    border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                  ),
                  child: Text(
                    "${job.matchScore}% MATCH FOR YOUR PROFILE",
                    style: GoogleFonts.inter(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: AppColors.primaryBurgundy,
                    ),
                  ),
                ),
                Text(
                  job.postedTime,
                  style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary),
                ),
              ],
            ),
            AppSpacing.v16,

            Text(
              job.title,
              style: AppTypography.headingL,
            ),
            AppSpacing.v4,
            Text(
              "${job.company} • ${job.location} • ${job.type}",
              style: GoogleFonts.inter(
                fontSize: 14,
                fontWeight: FontWeight.w500,
                color: AppColors.textSecondary,
              ),
            ),
            AppSpacing.v12,
            Text(
              job.salary,
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: AppColors.primaryBurgundy,
              ),
            ),
            AppSpacing.v24,

            // Action Buttons
            Wrap(
              spacing: 12,
              runSpacing: 10,
              children: [
                AppButton.primary(
                  text: "Apply via Verified ATS Link",
                  icon: Icons.open_in_new_rounded,
                  onPressed: () {},
                ),
                AppButton.secondary(
                  text: "Tailor Resume for Role",
                  icon: Icons.auto_awesome_rounded,
                  onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
                ),
                AppButton.ghost(
                  text: job.isSaved ? "Saved" : "Save Job",
                  icon: job.isSaved ? Icons.bookmark_rounded : Icons.bookmark_border_rounded,
                  onPressed: () => jobsState.toggleSaveJob(job.id),
                ),
              ],
            ),
            AppSpacing.v28,
            const Divider(color: AppColors.borderLight, height: 1),
            AppSpacing.v20,

            // Description
            Text("ROLE OVERVIEW", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
            AppSpacing.v10,
            Text(job.description, style: GoogleFonts.inter(fontSize: 14, height: 1.55, color: AppColors.textPrimary)),
            AppSpacing.v24,

            // Requirements
            Text("TECHNICAL REQUIREMENTS", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
            AppSpacing.v10,
            ...job.requirements.map((req) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text("• ", style: TextStyle(color: AppColors.primaryBurgundy, fontWeight: FontWeight.bold)),
                    Expanded(
                      child: Text(req, style: GoogleFonts.inter(fontSize: 13.5, height: 1.45, color: AppColors.textPrimary)),
                    ),
                  ],
                ),
              );
            }),
            AppSpacing.v20,

            // Skills Chips
            Text("TARGET COMPETENCY TAGS", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary)),
            AppSpacing.v10,
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: job.skills.map((s) {
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: AppColors.softSurface,
                    borderRadius: AppSpacing.roundedSm,
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Text(s, style: GoogleFonts.inter(fontSize: 12, color: AppColors.textPrimary)),
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }
}

class _JobListItemCard extends StatefulWidget {
  final JobModel job;
  final bool isSelected;
  final VoidCallback onTap;
  final VoidCallback onBookmark;

  const _JobListItemCard({
    required this.job,
    required this.isSelected,
    required this.onTap,
    required this.onBookmark,
  });

  @override
  State<_JobListItemCard> createState() => _JobListItemCardState();
}

class _JobListItemCardState extends State<_JobListItemCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final job = widget.job;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 140),
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: widget.isSelected ? AppColors.burgundyTint.withOpacity(0.4) : AppColors.white,
            borderRadius: AppSpacing.roundedLg,
            border: Border.all(
              color: widget.isSelected
                  ? AppColors.primaryBurgundy
                  : (_isHovered ? AppColors.primaryBurgundy.withOpacity(0.4) : AppColors.border),
              width: widget.isSelected ? 1.5 : 1,
            ),
            boxShadow: _isHovered ? AppShadows.cardHover : AppShadows.subtle,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(
                      color: AppColors.burgundyTint,
                      borderRadius: AppSpacing.roundedPill,
                    ),
                    child: Text(
                      "${job.matchScore}% MATCH",
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ),
                  IconButton(
                    icon: Icon(
                      job.isSaved ? Icons.bookmark_rounded : Icons.bookmark_border_rounded,
                      size: 18,
                      color: job.isSaved ? AppColors.primaryBurgundy : AppColors.textTertiary,
                    ),
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(),
                    onPressed: widget.onBookmark,
                  ),
                ],
              ),
              AppSpacing.v10,
              Text(
                job.title,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 15.5,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
              AppSpacing.v2,
              Text(
                "${job.company} • ${job.location}",
                style: GoogleFonts.inter(fontSize: 12.5, color: AppColors.textSecondary),
              ),
              AppSpacing.v8,
              Text(
                job.salary,
                style: GoogleFonts.inter(
                  fontSize: 13.5,
                  fontWeight: FontWeight.w600,
                  color: AppColors.primaryBurgundy,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
