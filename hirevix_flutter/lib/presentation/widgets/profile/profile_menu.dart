import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../state/app_state.dart';

class ProfileMenu extends StatelessWidget {
  const ProfileMenu({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    return Container(
      width: 280,
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.border),
        boxShadow: AppShadows.dropdown,
      ),
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // User Info Header
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 20,
                  backgroundColor: AppColors.primaryBurgundy,
                  child: Text(
                    "AV",
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: AppColors.textInverse,
                    ),
                  ),
                ),
                AppSpacing.h12,
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Flexible(
                            child: Text(
                              appState.userName,
                              style: GoogleFonts.plusJakartaSans(
                                fontSize: 13.5,
                                fontWeight: FontWeight.w700,
                                color: AppColors.textPrimary,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                          AppSpacing.h6,
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppColors.burgundyTint,
                              borderRadius: AppSpacing.roundedPill,
                              border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                            ),
                            child: Text(
                              appState.userPlan,
                              style: GoogleFonts.inter(
                                fontSize: 9.5,
                                fontWeight: FontWeight.w700,
                                color: AppColors.primaryBurgundy,
                              ),
                            ),
                          ),
                        ],
                      ),
                      AppSpacing.v2,
                      Text(
                        appState.userEmail,
                        style: GoogleFonts.inter(
                          fontSize: 11.5,
                          color: AppColors.textTertiary,
                        ),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const Divider(height: 1, color: AppColors.border),

          // Menu Items
          _ProfileMenuItem(
            icon: Icons.person_outline_rounded,
            label: "Career Profile",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.careerPath);
            },
          ),
          _ProfileMenuItem(
            icon: Icons.description_outlined,
            label: "My Resumes",
            badge: "3",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.resumeBuilder);
            },
          ),
          _ProfileMenuItem(
            icon: Icons.bookmark_border_rounded,
            label: "Saved Jobs",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.jobs);
            },
          ),
          _ProfileMenuItem(
            icon: Icons.school_outlined,
            label: "Learning Hub",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.learning);
            },
          ),
          const Divider(height: 1, color: AppColors.borderLight),
          _ProfileMenuItem(
            icon: Icons.workspace_premium_outlined,
            label: "Plan & Billing",
            badge: "PRO",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.pricing);
            },
          ),
          _ProfileMenuItem(
            icon: Icons.settings_outlined,
            label: "Settings",
            onTap: () {
              appState.closeProfileMenu();
            },
          ),
          _ProfileMenuItem(
            icon: Icons.help_outline_rounded,
            label: "Help & Documentation",
            onTap: () {
              appState.closeProfileMenu();
              appState.navigateTo(AppScreen.about);
            },
          ),
          const Divider(height: 1, color: AppColors.borderLight),
          _ProfileMenuItem(
            icon: Icons.logout_rounded,
            label: "Sign Out",
            isDanger: true,
            onTap: () {
              appState.closeProfileMenu();
            },
          ),
        ],
      ),
    );
  }
}

class _ProfileMenuItem extends StatefulWidget {
  final IconData icon;
  final String label;
  final String? badge;
  final bool isDanger;
  final VoidCallback onTap;

  const _ProfileMenuItem({
    required this.icon,
    required this.label,
    this.badge,
    this.isDanger = false,
    required this.onTap,
  });

  @override
  State<_ProfileMenuItem> createState() => _ProfileMenuItemState();
}

class _ProfileMenuItemState extends State<_ProfileMenuItem> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final Color fg = widget.isDanger
        ? AppColors.error
        : (_isHovered ? AppColors.primaryBurgundy : AppColors.textPrimary);

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 9),
          color: _isHovered ? AppColors.burgundyTint : Colors.transparent,
          child: Row(
            children: [
              Icon(widget.icon, size: 17, color: fg),
              AppSpacing.h12,
              Expanded(
                child: Text(
                  widget.label,
                  style: GoogleFonts.inter(
                    fontSize: 13,
                    fontWeight: FontWeight.w500,
                    color: fg,
                  ),
                ),
              ),
              if (widget.badge != null)
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                  decoration: BoxDecoration(
                    color: AppColors.softSurface,
                    borderRadius: AppSpacing.roundedPill,
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Text(
                    widget.badge!,
                    style: GoogleFonts.inter(
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
