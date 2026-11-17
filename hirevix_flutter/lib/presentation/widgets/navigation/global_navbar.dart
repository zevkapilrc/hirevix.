import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../state/app_state.dart';
import '../buttons/app_buttons.dart';
import 'nav_dropdowns.dart';

class GlobalNavbar extends StatefulWidget {
  final VoidCallback? onOpenMobileMenu;

  const GlobalNavbar({super.key, this.onOpenMobileMenu});

  @override
  State<GlobalNavbar> createState() => _GlobalNavbarState();
}

class _GlobalNavbarState extends State<GlobalNavbar> {
  String? _activeDropdown; // 'resume_ai', 'templates', 'tools', 'organizations'
  final LayerLink _resumeAiLink = LayerLink();
  final LayerLink _templatesLink = LayerLink();
  final LayerLink _toolsLink = LayerLink();
  final LayerLink _orgsLink = LayerLink();

  OverlayEntry? _dropdownOverlay;

  void _showDropdown(String name, LayerLink link, Widget panel) {
    _hideDropdown();
    setState(() => _activeDropdown = name);

    final overlay = Overlay.of(context);
    _dropdownOverlay = OverlayEntry(
      builder: (context) {
        return Stack(
          children: [
            // Backdrop to dismiss
            Positioned.fill(
              child: GestureDetector(
                behavior: HitTestBehavior.translucent,
                onTap: _hideDropdown,
              ),
            ),
            Positioned(
              width: name == 'templates' ? 520 : (name == 'tools' ? 480 : (name == 'organizations' ? 440 : 360)),
              child: CompositedTransformFollower(
                link: link,
                showWhenUnlinked: false,
                offset: const Offset(0, 48),
                child: panel,
              ),
            ),
          ],
        );
      },
    );

    overlay.insert(_dropdownOverlay!);
  }

  void _hideDropdown() {
    _dropdownOverlay?.remove();
    _dropdownOverlay = null;
    if (_activeDropdown != null) {
      setState(() => _activeDropdown = null);
    }
  }

  @override
  void dispose() {
    _dropdownOverlay?.remove();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      height: 68,
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border(bottom: BorderSide(color: AppColors.border, width: 1)),
      ),
      child: MaxWidthContainer(
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: Row(
          children: [
            // ── 1. Logo ──
            MouseRegion(
              cursor: SystemMouseCursors.click,
              child: GestureDetector(
                onTap: () {
                  _hideDropdown();
                  appState.navigateTo(AppScreen.home);
                },
                child: Row(
                  children: [
                    Container(
                      width: 32,
                      height: 32,
                      decoration: const BoxDecoration(
                        color: AppColors.primaryBurgundy,
                        borderRadius: AppSpacing.roundedSm,
                      ),
                      child: Center(
                        child: Text(
                          "H",
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 18,
                            fontWeight: FontWeight.w900,
                            color: AppColors.textInverse,
                          ),
                        ),
                      ),
                    ),
                    AppSpacing.h10,
                    Text(
                      "HIREVIX",
                      style: GoogleFonts.plusJakartaSans(
                        fontSize: 19,
                        fontWeight: FontWeight.w900,
                        letterSpacing: 0.5,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ],
                ),
              ),
            ),

            if (isDesktop) ...[
              AppSpacing.h32,
              // ── 2. Desktop Navigation Links & Dropdowns ──
              CompositedTransformTarget(
                link: _resumeAiLink,
                child: _NavDropdownTrigger(
                  title: "Resume AI",
                  isOpen: _activeDropdown == 'resume_ai',
                  onTap: () {
                    if (_activeDropdown == 'resume_ai') {
                      _hideDropdown();
                    } else {
                      _showDropdown(
                        'resume_ai',
                        _resumeAiLink,
                        ResumeAIDropdownPanel(onClose: _hideDropdown),
                      );
                    }
                  },
                ),
              ),
              AppSpacing.h8,
              CompositedTransformTarget(
                link: _templatesLink,
                child: _NavDropdownTrigger(
                  title: "Templates",
                  isOpen: _activeDropdown == 'templates',
                  onTap: () {
                    if (_activeDropdown == 'templates') {
                      _hideDropdown();
                    } else {
                      _showDropdown(
                        'templates',
                        _templatesLink,
                        TemplatesDropdownPanel(onClose: _hideDropdown),
                      );
                    }
                  },
                ),
              ),
              AppSpacing.h8,
              CompositedTransformTarget(
                link: _toolsLink,
                child: _NavDropdownTrigger(
                  title: "Tools",
                  isOpen: _activeDropdown == 'tools',
                  onTap: () {
                    if (_activeDropdown == 'tools') {
                      _hideDropdown();
                    } else {
                      _showDropdown(
                        'tools',
                        _toolsLink,
                        ToolsDropdownPanel(onClose: _hideDropdown),
                      );
                    }
                  },
                ),
              ),
              AppSpacing.h8,
              CompositedTransformTarget(
                link: _orgsLink,
                child: _NavDropdownTrigger(
                  title: "Organizations",
                  isOpen: _activeDropdown == 'organizations',
                  onTap: () {
                    if (_activeDropdown == 'organizations') {
                      _hideDropdown();
                    } else {
                      _showDropdown(
                        'organizations',
                        _orgsLink,
                        OrganizationsDropdownPanel(onClose: _hideDropdown),
                      );
                    }
                  },
                ),
              ),
              AppSpacing.h8,
              _NavLinkButton(
                title: "Pricing",
                isActive: appState.currentScreen == AppScreen.pricing,
                onTap: () {
                  _hideDropdown();
                  appState.navigateTo(AppScreen.pricing);
                },
              ),
              AppSpacing.h8,
              _NavLinkButton(
                title: "About",
                isActive: appState.currentScreen == AppScreen.about,
                onTap: () {
                  _hideDropdown();
                  appState.navigateTo(AppScreen.about);
                },
              ),
            ],

            const Spacer(),

            // ── 3. Right Action Group ──
            // Command Search Button (⌘K)
            MouseRegion(
              cursor: SystemMouseCursors.click,
              child: GestureDetector(
                onTap: () => appState.toggleCommandPalette(),
                child: Container(
                  height: 38,
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  decoration: BoxDecoration(
                    color: AppColors.softSurface,
                    borderRadius: AppSpacing.roundedMd,
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.search_rounded, size: 16, color: AppColors.textTertiary),
                      if (isDesktop) ...[
                        AppSpacing.h8,
                        Text(
                          "Search...",
                          style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary),
                        ),
                        AppSpacing.h12,
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: AppSpacing.roundedSm,
                            border: Border.all(color: AppColors.border),
                          ),
                          child: Text(
                            "⌘K",
                            style: GoogleFonts.jetBrainsMono(
                              fontSize: 10.5,
                              fontWeight: FontWeight.w600,
                              color: AppColors.textTertiary,
                            ),
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              ),
            ),
            AppSpacing.h10,

            // AI Copilot Quick Trigger
            AppIconButton(
              icon: Icons.auto_awesome_rounded,
              color: AppColors.primaryBurgundy,
              tooltip: "Hirevix Copilot",
              onPressed: () => appState.toggleAiCopilot(),
            ),
            AppSpacing.h10,

            // Notification Bell with Badge
            Stack(
              clipBehavior: Clip.none,
              children: [
                AppIconButton(
                  icon: Icons.notifications_none_rounded,
                  tooltip: "Notifications",
                  onPressed: () => appState.toggleNotifications(),
                ),
                if (appState.unreadNotificationsCount > 0)
                  Positioned(
                    top: 2,
                    right: 2,
                    child: Container(
                      width: 9,
                      height: 9,
                      decoration: const BoxDecoration(
                        color: AppColors.primaryBurgundy,
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
              ],
            ),
            AppSpacing.h10,

            // User Profile Avatar Trigger
            MouseRegion(
              cursor: SystemMouseCursors.click,
              child: GestureDetector(
                onTap: () => appState.toggleProfileMenu(),
                child: Container(
                  width: 38,
                  height: 38,
                  decoration: BoxDecoration(
                    color: AppColors.burgundyTint,
                    borderRadius: AppSpacing.roundedMd,
                    border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                  ),
                  child: Center(
                    child: Text(
                      "AV",
                      style: GoogleFonts.inter(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ),
                ),
              ),
            ),

            if (isDesktop) ...[
              AppSpacing.h16,
              AppButton.primary(
                text: "Create Resume",
                size: AppButtonSize.sm,
                icon: Icons.add_rounded,
                onPressed: () {
                  _hideDropdown();
                  appState.navigateTo(AppScreen.resumeBuilder);
                },
              ),
            ] else ...[
              AppSpacing.h10,
              // Mobile menu button
              IconButton(
                icon: const Icon(Icons.menu_rounded, color: AppColors.textPrimary),
                onPressed: widget.onOpenMobileMenu,
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _NavDropdownTrigger extends StatefulWidget {
  final String title;
  final bool isOpen;
  final VoidCallback onTap;

  const _NavDropdownTrigger({
    required this.title,
    required this.isOpen,
    required this.onTap,
  });

  @override
  State<_NavDropdownTrigger> createState() => _NavDropdownTriggerState();
}

class _NavDropdownTriggerState extends State<_NavDropdownTrigger> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final active = widget.isOpen || _isHovered;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
          decoration: BoxDecoration(
            color: active ? AppColors.softSurface : Colors.transparent,
            borderRadius: AppSpacing.roundedSm,
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                widget.title,
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                  color: active ? AppColors.primaryBurgundy : AppColors.textPrimary,
                ),
              ),
              AppSpacing.h4,
              AnimatedRotation(
                turns: widget.isOpen ? 0.5 : 0,
                duration: const Duration(milliseconds: 150),
                child: Icon(
                  Icons.keyboard_arrow_down_rounded,
                  size: 16,
                  color: active ? AppColors.primaryBurgundy : AppColors.textTertiary,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _NavLinkButton extends StatefulWidget {
  final String title;
  final bool isActive;
  final VoidCallback onTap;

  const _NavLinkButton({
    required this.title,
    required this.isActive,
    required this.onTap,
  });

  @override
  State<_NavLinkButton> createState() => _NavLinkButtonState();
}

class _NavLinkButtonState extends State<_NavLinkButton> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final active = widget.isActive || _isHovered;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
          decoration: BoxDecoration(
            color: active ? AppColors.softSurface : Colors.transparent,
            borderRadius: AppSpacing.roundedSm,
          ),
          child: Text(
            widget.title,
            style: GoogleFonts.inter(
              fontSize: 14,
              fontWeight: widget.isActive ? FontWeight.w600 : FontWeight.w500,
              color: active ? AppColors.primaryBurgundy : AppColors.textPrimary,
            ),
          ),
        ),
      ),
    );
  }
}
