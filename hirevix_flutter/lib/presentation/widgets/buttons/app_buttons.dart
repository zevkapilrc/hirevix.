import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_spacing.dart';

enum AppButtonVariant {
  primary,
  secondary,
  ghost,
  danger,
  ai,
  premium,
}

enum AppButtonSize {
  sm,
  md,
  lg,
}

/// Centralized Reusable Button System for Hirevix
class AppButton extends StatefulWidget {
  final String text;
  final VoidCallback? onPressed;
  final AppButtonVariant variant;
  final AppButtonSize size;
  final IconData? icon;
  final IconData? trailingIcon;
  final bool isLoading;
  final bool isFullWidth;

  const AppButton({
    super.key,
    required this.text,
    this.onPressed,
    this.variant = AppButtonVariant.primary,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  });

  const AppButton.primary({
    super.key,
    required this.text,
    this.onPressed,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  }) : variant = AppButtonVariant.primary;

  const AppButton.secondary({
    super.key,
    required this.text,
    this.onPressed,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  }) : variant = AppButtonVariant.secondary;

  const AppButton.ghost({
    super.key,
    required this.text,
    this.onPressed,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  }) : variant = AppButtonVariant.ghost;

  const AppButton.ai({
    super.key,
    required this.text,
    this.onPressed,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  }) : variant = AppButtonVariant.ai;

  const AppButton.premium({
    super.key,
    required this.text,
    this.onPressed,
    this.size = AppButtonSize.md,
    this.icon,
    this.trailingIcon,
    this.isLoading = false,
    this.isFullWidth = false,
  }) : variant = AppButtonVariant.premium;

  @override
  State<AppButton> createState() => _AppButtonState();
}

class _AppButtonState extends State<AppButton> {
  bool _isHovered = false;
  bool _isPressed = false;

  @override
  Widget build(BuildContext context) {
    final bool isEnabled = widget.onPressed != null && !widget.isLoading;

    // Heights and Paddings based on Size
    final double height;
    final EdgeInsets padding;
    final double fontSize;
    final double iconSize;

    switch (widget.size) {
      case AppButtonSize.sm:
        height = 36.0;
        padding = const EdgeInsets.symmetric(horizontal: 14.0);
        fontSize = 13.0;
        iconSize = 15.0;
        break;
      case AppButtonSize.md:
        height = 44.0;
        padding = const EdgeInsets.symmetric(horizontal: 20.0);
        fontSize = 14.5;
        iconSize = 18.0;
        break;
      case AppButtonSize.lg:
        height = 52.0;
        padding = const EdgeInsets.symmetric(horizontal: 28.0);
        fontSize = 16.0;
        iconSize = 20.0;
        break;
    }

    // Colors and styling based on variant & state
    Color bg;
    Color fg;
    Border? border;
    Gradient? gradient;

    switch (widget.variant) {
      case AppButtonVariant.primary:
        if (!isEnabled) {
          bg = AppColors.softSurface;
          fg = AppColors.textMuted;
        } else if (_isPressed) {
          bg = AppColors.darkBurgundy;
          fg = AppColors.textInverse;
        } else if (_isHovered) {
          bg = AppColors.secondaryBurgundy;
          fg = AppColors.textInverse;
        } else {
          bg = AppColors.primaryBurgundy;
          fg = AppColors.textInverse;
        }
        break;

      case AppButtonVariant.secondary:
        if (!isEnabled) {
          bg = AppColors.softSurface;
          fg = AppColors.textMuted;
          border = Border.all(color: AppColors.borderLight);
        } else if (_isHovered) {
          bg = AppColors.burgundyTint;
          fg = AppColors.primaryBurgundy;
          border = Border.all(color: AppColors.primaryBurgundy);
        } else {
          bg = AppColors.white;
          fg = AppColors.textPrimary;
          border = Border.all(color: AppColors.border);
        }
        break;

      case AppButtonVariant.ghost:
        if (!isEnabled) {
          bg = Colors.transparent;
          fg = AppColors.textMuted;
        } else if (_isHovered) {
          bg = AppColors.softSurface;
          fg = AppColors.primaryBurgundy;
        } else {
          bg = Colors.transparent;
          fg = AppColors.textSecondary;
        }
        break;

      case AppButtonVariant.danger:
        if (!isEnabled) {
          bg = AppColors.softSurface;
          fg = AppColors.textMuted;
        } else if (_isHovered) {
          bg = const Color(0xFFA51D2C);
          fg = AppColors.textInverse;
        } else {
          bg = AppColors.error;
          fg = AppColors.textInverse;
        }
        break;

      case AppButtonVariant.ai:
        if (!isEnabled) {
          bg = AppColors.softSurface;
          fg = AppColors.textMuted;
        } else {
          gradient = _isHovered
              ? const LinearGradient(
                  colors: [Color(0xFF7A1026), Color(0xFF9E1D3B)],
                )
              : AppColors.aiBadgeGradient;
          fg = AppColors.textInverse;
        }
        bg = AppColors.primaryBurgundy;
        break;

      case AppButtonVariant.premium:
        if (!isEnabled) {
          bg = AppColors.softSurface;
          fg = AppColors.textMuted;
        } else {
          gradient = AppColors.burgundyBannerGradient;
          fg = AppColors.textInverse;
        }
        bg = AppColors.primaryBurgundy;
        break;
    }

    Widget content = Row(
      mainAxisSize: widget.isFullWidth ? MainAxisSize.max : MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        if (widget.isLoading) ...[
          SizedBox(
            width: iconSize,
            height: iconSize,
            child: CircularProgressIndicator(
              strokeWidth: 2,
              valueColor: AlwaysStoppedAnimation<Color>(fg),
            ),
          ),
          AppSpacing.h8,
        ] else if (widget.icon != null) ...[
          Icon(widget.icon, size: iconSize, color: fg),
          AppSpacing.h8,
        ],
        Text(
          widget.text,
          style: GoogleFonts.inter(
            color: fg,
            fontSize: fontSize,
            fontWeight: FontWeight.w600,
            letterSpacing: 0.1,
          ),
        ),
        if (widget.trailingIcon != null && !widget.isLoading) ...[
          AppSpacing.h8,
          Icon(widget.trailingIcon, size: iconSize, color: fg),
        ],
      ],
    );

    return MouseRegion(
      cursor: isEnabled ? SystemMouseCursors.click : SystemMouseCursors.basic,
      onEnter: (_) => isEnabled ? setState(() => _isHovered = true) : null,
      onExit: (_) => isEnabled ? setState(() => _isHovered = false) : null,
      child: GestureDetector(
        onTapDown: (_) => isEnabled ? setState(() => _isPressed = true) : null,
        onTapUp: (_) => isEnabled ? setState(() => _isPressed = false) : null,
        onTapCancel: () => isEnabled ? setState(() => _isPressed = false) : null,
        onTap: isEnabled ? widget.onPressed : null,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 150),
          curve: Curves.easeOut,
          height: height,
          padding: padding,
          width: widget.isFullWidth ? double.infinity : null,
          decoration: BoxDecoration(
            color: gradient == null ? bg : null,
            gradient: gradient,
            border: border,
            borderRadius: AppSpacing.roundedMd,
            boxShadow: _isHovered && isEnabled && widget.variant == AppButtonVariant.primary
                ? [
                    BoxShadow(
                      color: AppColors.primaryBurgundy.withOpacity(0.25),
                      blurRadius: 12,
                      offset: const Offset(0, 4),
                    ),
                  ]
                : null,
          ),
          alignment: Alignment.center,
          child: content,
        ),
      ),
    );
  }
}

/// Compact Reusable Icon Button
class AppIconButton extends StatefulWidget {
  final IconData icon;
  final VoidCallback? onPressed;
  final String? tooltip;
  final double size;
  final Color? color;
  final Color? backgroundColor;
  final bool hasBorder;

  const AppIconButton({
    super.key,
    required this.icon,
    this.onPressed,
    this.tooltip,
    this.size = 38.0,
    this.color,
    this.backgroundColor,
    this.hasBorder = true,
  });

  @override
  State<AppIconButton> createState() => _AppIconButtonState();
}

class _AppIconButtonState extends State<AppIconButton> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final bool isEnabled = widget.onPressed != null;
    final Color fgColor = widget.color ?? (_isHovered ? AppColors.primaryBurgundy : AppColors.textSecondary);
    final Color bgColor = widget.backgroundColor ?? (_isHovered ? AppColors.burgundyTint : AppColors.white);

    Widget button = MouseRegion(
      cursor: isEnabled ? SystemMouseCursors.click : SystemMouseCursors.basic,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onPressed,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 120),
          width: widget.size,
          height: widget.size,
          decoration: BoxDecoration(
            color: bgColor,
            borderRadius: AppSpacing.roundedMd,
            border: widget.hasBorder
                ? Border.all(
                    color: _isHovered ? AppColors.primaryBurgundy.withOpacity(0.4) : AppColors.border,
                  )
                : null,
          ),
          child: Center(
            child: Icon(
              widget.icon,
              size: widget.size * 0.48,
              color: fgColor,
            ),
          ),
        ),
      ),
    );

    if (widget.tooltip != null) {
      return Tooltip(message: widget.tooltip!, child: button);
    }
    return button;
  }
}
