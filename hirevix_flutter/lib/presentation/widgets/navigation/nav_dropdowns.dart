import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../state/app_state.dart';

/// Dropdown panel for "Resume AI"
class ResumeAIDropdownPanel extends StatelessWidget {
  final VoidCallback onClose;

  const ResumeAIDropdownPanel({super.key, required this.onClose});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);

    return Container(
      width: 360,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.dropdown,
      ),
      padding: const EdgeInsets.all(12),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          _DropdownItem(
            icon: Icons.edit_document,
            title: "Create Resume",
            description: "Build an ATS-optimized resume with AI suggestions & templates",
            badge: "POPULAR",
            onTap: () {
              onClose();
              appState.navigateTo(AppScreen.resumeBuilder);
            },
          ),
          AppSpacing.v8,
          _DropdownItem(
            icon: Icons.analytics_outlined,
            title: "Analyze Resume",
            description: "Upload your resume for real-time ATS scoring & keyword gaps",
            badge: "AI 88+",
            onTap: () {
              onClose();
              appState.navigateTo(AppScreen.resumeAnalyzer);
            },
          ),
        ],
      ),
    );
  }
}

/// Dropdown panel for "Templates" (Mega menu)
class TemplatesDropdownPanel extends StatelessWidget {
  final VoidCallback onClose;

  const TemplatesDropdownPanel({super.key, required this.onClose});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);

    return Container(
      width: 520,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.dropdown,
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                "DOCUMENT & CAREER TEMPLATES",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: AppColors.textTertiary,
                ),
              ),
              InkWell(
                onTap: () {
                  onClose();
                  appState.navigateTo(AppScreen.templates);
                },
                child: Text(
                  "Explore All (32+) →",
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v12,
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  children: [
                    _DropdownItem(
                      icon: Icons.badge_outlined,
                      title: "Resume Templates",
                      description: "Fortune 500 ATS compliant layouts",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.templates);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.mark_email_read_outlined,
                      title: "Cover Letter Templates",
                      description: "Contextual job-aligned narratives",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.templates);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.work_history_outlined,
                      title: "Job Applications",
                      description: "Portfolio & technical summaries",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.templates);
                      },
                    ),
                  ],
                ),
              ),
              AppSpacing.h12,
              Expanded(
                child: Column(
                  children: [
                    _DropdownItem(
                      icon: Icons.auto_awesome_mosaic_outlined,
                      title: "Professional Branding",
                      description: "LinkedIn header & profile formats",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.templates);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.article_outlined,
                      title: "Executive Summaries",
                      description: "High-impact leadership briefs",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.templates);
                      },
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Dropdown panel for "Tools"
class ToolsDropdownPanel extends StatelessWidget {
  final VoidCallback onClose;

  const ToolsDropdownPanel({super.key, required this.onClose});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);

    return Container(
      width: 480,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.dropdown,
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "CAREER INTELLIGENCE",
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: AppColors.textTertiary,
                      ),
                    ),
                    AppSpacing.v10,
                    _DropdownItem(
                      icon: Icons.route_outlined,
                      title: "Career Path",
                      description: "Trajectory mapping & milestones",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.careerPath);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.work_outline_rounded,
                      title: "Jobs Discovery",
                      description: "AI-matched roles & salary insights",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.jobs);
                      },
                    ),
                  ],
                ),
              ),
              AppSpacing.h16,
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "DEVELOPMENT & PRACTICE",
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: AppColors.textTertiary,
                      ),
                    ),
                    AppSpacing.v10,
                    _DropdownItem(
                      icon: Icons.videocam_outlined,
                      title: "Mock Interview",
                      description: "Rubric evaluation & feedback",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.interview);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.compare_arrows_rounded,
                      title: "Skill Gap",
                      description: "Target role missing competencies",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.skillGap);
                      },
                    ),
                    AppSpacing.v6,
                    _DropdownItem(
                      icon: Icons.school_outlined,
                      title: "Learning Hub",
                      description: "Curated paths & certifications",
                      onTap: () {
                        onClose();
                        appState.navigateTo(AppScreen.learning);
                      },
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Dropdown panel for "Organizations"
class OrganizationsDropdownPanel extends StatelessWidget {
  final VoidCallback onClose;

  const OrganizationsDropdownPanel({super.key, required this.onClose});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);

    return Container(
      width: 440,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.dropdown,
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          _DropdownItem(
            icon: Icons.account_balance_outlined,
            title: "For Universities & Colleges",
            description: "Career ecosystem, placement cell automation & student readiness",
            badge: "CAMPUS",
            onTap: () {
              onClose();
              appState.navigateTo(AppScreen.organizations);
            },
          ),
          AppSpacing.v10,
          _DropdownItem(
            icon: Icons.business_rounded,
            title: "For Enterprises",
            description: "Workforce intelligence, internal talent mobility & skill maps",
            badge: "ENTERPRISE",
            onTap: () {
              onClose();
              appState.navigateTo(AppScreen.organizations);
            },
          ),
        ],
      ),
    );
  }
}

class _DropdownItem extends StatefulWidget {
  final IconData icon;
  final String title;
  final String description;
  final String? badge;
  final VoidCallback onTap;

  const _DropdownItem({
    required this.icon,
    required this.title,
    required this.description,
    this.badge,
    required this.onTap,
  });

  @override
  State<_DropdownItem> createState() => _DropdownItemState();
}

class _DropdownItemState extends State<_DropdownItem> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 140),
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: _isHovered ? AppColors.burgundyTint : Colors.transparent,
            borderRadius: AppSpacing.roundedMd,
          ),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _isHovered ? AppColors.primaryBurgundy : AppColors.softSurface,
                  borderRadius: AppSpacing.roundedSm,
                ),
                child: Icon(
                  widget.icon,
                  size: 18,
                  color: _isHovered ? AppColors.white : AppColors.primaryBurgundy,
                ),
              ),
              AppSpacing.h12,
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Text(
                          widget.title,
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                            color: _isHovered ? AppColors.primaryBurgundy : AppColors.textPrimary,
                          ),
                        ),
                        if (widget.badge != null) ...[
                          AppSpacing.h8,
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppColors.burgundySurface,
                              borderRadius: AppSpacing.roundedPill,
                            ),
                            child: Text(
                              widget.badge!,
                              style: GoogleFonts.inter(
                                fontSize: 9.5,
                                fontWeight: FontWeight.w700,
                                color: AppColors.primaryBurgundy,
                              ),
                            ),
                          ),
                        ],
                      ],
                    ),
                    AppSpacing.v4,
                    Text(
                      widget.description,
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        height: 1.4,
                        color: AppColors.textSecondary,
                      ),
                    ),
                  ],
                ),
              ),
              AppSpacing.h8,
              Icon(
                Icons.arrow_forward_rounded,
                size: 14,
                color: _isHovered ? AppColors.primaryBurgundy : AppColors.textMuted,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
