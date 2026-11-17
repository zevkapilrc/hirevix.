import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../state/app_state.dart';
import '../buttons/app_buttons.dart';

class MobileNavDrawer extends StatelessWidget {
  const MobileNavDrawer({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    return Drawer(
      backgroundColor: AppColors.white,
      child: SafeArea(
        child: Column(
          children: [
            // Drawer Header
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 28,
                        height: 28,
                        decoration: const BoxDecoration(
                          color: AppColors.primaryBurgundy,
                          borderRadius: AppSpacing.roundedSm,
                        ),
                        child: Center(
                          child: Text(
                            "H",
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 16,
                              fontWeight: FontWeight.w900,
                              color: AppColors.textInverse,
                            ),
                          ),
                        ),
                      ),
                      AppSpacing.h8,
                      Text(
                        "HIREVIX",
                        style: GoogleFonts.plusJakartaSans(
                          fontSize: 17,
                          fontWeight: FontWeight.w900,
                          color: AppColors.primaryBurgundy,
                        ),
                      ),
                    ],
                  ),
                  IconButton(
                    icon: const Icon(Icons.close_rounded, color: AppColors.textSecondary),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            const Divider(height: 1, color: AppColors.border),

            // Navigation Links
            Expanded(
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  _SectionHeader(title: "RESUME AI"),
                  _MobileNavItem(
                    icon: Icons.edit_document,
                    title: "Resume Builder",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.resumeBuilder);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.analytics_outlined,
                    title: "Resume Analyzer",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.resumeAnalyzer);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.auto_awesome_mosaic_outlined,
                    title: "Template Marketplace",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.templates);
                    },
                  ),
                  AppSpacing.v16,
                  _SectionHeader(title: "CAREER INTELLIGENCE"),
                  _MobileNavItem(
                    icon: Icons.work_outline_rounded,
                    title: "Job Discovery",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.jobs);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.route_outlined,
                    title: "Career Path",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.careerPath);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.compare_arrows_rounded,
                    title: "Skill Gap Analysis",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.skillGap);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.videocam_outlined,
                    title: "Mock Interview",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.interview);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.school_outlined,
                    title: "Learning Hub",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.learning);
                    },
                  ),
                  AppSpacing.v16,
                  _SectionHeader(title: "ORGANIZATIONS & INFO"),
                  _MobileNavItem(
                    icon: Icons.business_rounded,
                    title: "For Universities & Enterprise",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.organizations);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.workspace_premium_outlined,
                    title: "Pricing & Plans",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.pricing);
                    },
                  ),
                  _MobileNavItem(
                    icon: Icons.info_outline_rounded,
                    title: "About Hirevix",
                    onTap: () {
                      Navigator.pop(context);
                      appState.navigateTo(AppScreen.about);
                    },
                  ),
                ],
              ),
            ),

            // Bottom CTA
            Padding(
              padding: const EdgeInsets.all(20),
              child: AppButton.primary(
                text: "Create Your Resume",
                isFullWidth: true,
                onPressed: () {
                  Navigator.pop(context);
                  appState.navigateTo(AppScreen.resumeBuilder);
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SectionHeader extends StatelessWidget {
  final String title;

  const _SectionHeader({required this.title});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(left: 8, bottom: 8, top: 4),
      child: Text(
        title,
        style: GoogleFonts.inter(
          fontSize: 10.5,
          fontWeight: FontWeight.w700,
          letterSpacing: 0.8,
          color: AppColors.textTertiary,
        ),
      ),
    );
  }
}

class _MobileNavItem extends StatelessWidget {
  final IconData icon;
  final String title;
  final VoidCallback onTap;

  const _MobileNavItem({
    required this.icon,
    required this.title,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, size: 20, color: AppColors.primaryBurgundy),
      title: Text(
        title,
        style: GoogleFonts.inter(
          fontSize: 14,
          fontWeight: FontWeight.w500,
          color: AppColors.textPrimary,
        ),
      ),
      trailing: const Icon(Icons.chevron_right_rounded, size: 18, color: AppColors.textMuted),
      contentPadding: const EdgeInsets.symmetric(horizontal: 8, vertical: 0),
      visualDensity: VisualDensity.compact,
      shape: RoundedRectangleBorder(borderRadius: AppSpacing.roundedMd),
      onTap: onTap,
    );
  }
}
