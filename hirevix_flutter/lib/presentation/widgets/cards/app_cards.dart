import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';

/// Base Standard Card with subtle hover states
class AppCard extends StatefulWidget {
  final Widget child;
  final EdgeInsetsGeometry padding;
  final Color? backgroundColor;
  final Border? border;
  final VoidCallback? onTap;
  final bool enableHover;
  final BorderRadius? borderRadius;

  const AppCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(24.0),
    this.backgroundColor,
    this.border,
    this.onTap,
    this.enableHover = true,
    this.borderRadius,
  });

  @override
  State<AppCard> createState() => _AppCardState();
}

class _AppCardState extends State<AppCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final radius = widget.borderRadius ?? AppSpacing.roundedLg;
    final isClickable = widget.onTap != null;

    return MouseRegion(
      cursor: isClickable ? SystemMouseCursors.click : SystemMouseCursors.basic,
      onEnter: (_) => widget.enableHover ? setState(() => _isHovered = true) : null,
      onExit: (_) => widget.enableHover ? setState(() => _isHovered = false) : null,
      child: GestureDetector(
        onTap: widget.onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 180),
          curve: Curves.easeOut,
          padding: widget.padding,
          transform: _isHovered && widget.enableHover
              ? (Matrix4.identity()..translate(0, -3, 0))
              : Matrix4.identity(),
          decoration: BoxDecoration(
            color: widget.backgroundColor ?? AppColors.white,
            borderRadius: radius,
            border: widget.border ??
                Border.all(
                  color: _isHovered && widget.enableHover
                      ? AppColors.primaryBurgundy.withOpacity(0.35)
                      : AppColors.border,
                  width: 1,
                ),
            boxShadow: _isHovered && widget.enableHover
                ? AppShadows.cardHover
                : AppShadows.card,
          ),
          child: widget.child,
        ),
      ),
    );
  }
}

/// Feature Pillar Card for the "One Career Workspace" ecosystem
class FeaturePillarCard extends StatefulWidget {
  final IconData icon;
  final String title;
  final String description;
  final String tag;
  final VoidCallback? onTap;
  final Color? accentColor;

  const FeaturePillarCard({
    super.key,
    required this.icon,
    required this.title,
    required this.description,
    required this.tag,
    this.onTap,
    this.accentColor,
  });

  @override
  State<FeaturePillarCard> createState() => _FeaturePillarCardState();
}

class _FeaturePillarCardState extends State<FeaturePillarCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final accent = widget.accentColor ?? AppColors.primaryBurgundy;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          padding: const EdgeInsets.all(24.0),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: AppSpacing.roundedLg,
            border: Border.all(
              color: _isHovered ? accent.withOpacity(0.4) : AppColors.border,
              width: 1.2,
            ),
            boxShadow: _isHovered ? AppShadows.cardHover : AppShadows.card,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        width: 48,
                        height: 48,
                        decoration: BoxDecoration(
                          color: _isHovered ? accent : accent.withOpacity(0.08),
                          borderRadius: AppSpacing.roundedMd,
                        ),
                        child: Icon(
                          widget.icon,
                          color: _isHovered ? AppColors.white : accent,
                          size: 22,
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: AppColors.softSurface,
                          borderRadius: AppSpacing.roundedPill,
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Text(
                          widget.tag,
                          style: GoogleFonts.inter(
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ),
                    ],
                  ),
                  AppSpacing.v20,
                  Text(
                    widget.title,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: AppColors.textPrimary,
                    ),
                  ),
                  AppSpacing.v8,
                  Text(
                    widget.description,
                    style: GoogleFonts.inter(
                      fontSize: 14,
                      height: 1.5,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
              AppSpacing.v20,
              Row(
                children: [
                  Text(
                    "Explore Feature",
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: _isHovered ? accent : AppColors.textPrimary,
                    ),
                  ),
                  AppSpacing.h4,
                  AnimatedSlide(
                    offset: _isHovered ? const Offset(0.2, 0) : Offset.zero,
                    duration: const Duration(milliseconds: 150),
                    child: Icon(
                      Icons.arrow_forward_rounded,
                      size: 14,
                      color: _isHovered ? accent : AppColors.textPrimary,
                    ),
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

/// AI Intelligence Card with subtle burgundy accent border & badge
class AICard extends StatelessWidget {
  final Widget child;
  final String? title;
  final String badgeText;

  const AICard({
    super.key,
    required this.child,
    this.title,
    this.badgeText = "AI INTELLIGENCE",
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.25), width: 1.2),
        boxShadow: AppShadows.subtle,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
            decoration: const BoxDecoration(
              color: AppColors.burgundyTint,
              borderRadius: BorderRadius.vertical(top: Radius.circular(13)),
              border: Border(bottom: BorderSide(color: AppColors.borderLight)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    const Icon(Icons.auto_awesome_rounded, size: 16, color: AppColors.primaryBurgundy),
                    AppSpacing.h8,
                    Text(
                      badgeText,
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ],
                ),
                if (title != null)
                  Text(
                    title!,
                    style: GoogleFonts.inter(
                      fontSize: 12,
                      fontWeight: FontWeight.w500,
                      color: AppColors.textSecondary,
                    ),
                  ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(20),
            child: child,
          ),
        ],
      ),
    );
  }
}
