import 'package:flutter/material.dart';

/// Centralized Design System Colors for Hirevix
/// Premium Deep Burgundy Identity with Warm Ivory & Soft Neutral Surfaces
class AppColors {
  AppColors._();

  // ── Core Brand Burgundy Palette ──
  static const Color primaryBurgundy = Color(0xFF650015);
  static const Color secondaryBurgundy = Color(0xFF7A1026);
  static const Color darkBurgundy = Color(0xFF3A000B);
  static const Color wineBurgundy = Color(0xFF4A0513);
  static const Color deepBurgundyDarkest = Color(0xFF1D0005);
  static const Color lightBurgundy = Color(0xFF8C1D36);
  static const Color burgundyTint = Color(0xFFF9EEF1);
  static const Color burgundySurface = Color(0xFFF4E5E9);

  // ── Neutral Foundation Surfaces ──
  static const Color warmWhite = Color(0xFFFAF8F6);
  static const Color softSurface = Color(0xFFF4F1EF);
  static const Color white = Color(0xFFFFFFFF);
  static const Color surfaceCard = Color(0xFFFFFFFF);
  static const Color surfaceElevated = Color(0xFFFFFFFF);
  static const Color surfaceMuted = Color(0xFFEFECE9);

  // ── Typography & Ink ──
  static const Color deepNeutral = Color(0xFF171418);
  static const Color textPrimary = Color(0xFF171418);
  static const Color textSecondary = Color(0xFF5A5557);
  static const Color textTertiary = Color(0xFF8A8487);
  static const Color textMuted = Color(0xFFA5A0A2);
  static const Color textInverse = Color(0xFFFFFFFF);
  static const Color textOnBurgundy = Color(0xFFFAF8F6);

  // ── Borders & Dividers ──
  static const Color border = Color(0xFFE7E1DE);
  static const Color borderLight = Color(0xFFF0EAE7);
  static const Color borderStrong = Color(0xFFD3C9C5);
  static const Color borderHover = Color(0xFFC7B8B5);
  static const Color borderActive = Color(0xFF650015);

  // ── Accent Colors (Carefully Controlled & Semantic) ──
  static const Color success = Color(0xFF1E7E55);
  static const Color successBg = Color(0xFFEAF5EE);
  static const Color successBorder = Color(0xFFC3E3CE);

  static const Color warning = Color(0xFFB86A04);
  static const Color warningBg = Color(0xFFFEF7EC);
  static const Color warningBorder = Color(0xFFFCE1B6);

  static const Color error = Color(0xFFC22838);
  static const Color errorBg = Color(0xFFFDF0F1);
  static const Color errorBorder = Color(0xFFF8C6CB);

  static const Color info = Color(0xFF1E6091);
  static const Color infoBg = Color(0xFFEEF5FA);
  static const Color infoBorder = Color(0xFFC8DFEF);

  // ── AI Glow & Category Accents ──
  static const Color aiPurple = Color(0xFF703894);
  static const Color aiPurpleBg = Color(0xFFF6F0FA);
  static const Color aiAccent = Color(0xFF8F1733);
  static const Color goldAccent = Color(0xFFD4AF37);
  static const Color bronzeAccent = Color(0xFF9E6B55);

  // ── Gradients ──
  static const LinearGradient burgundyHeroGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [
      Color(0xFF650015),
      Color(0xFF4A0513),
      Color(0xFF3A000B),
    ],
  );

  static const LinearGradient burgundyBannerGradient = LinearGradient(
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
    colors: [
      Color(0xFF650015),
      Color(0xFF7A1026),
    ],
  );

  static const LinearGradient surfaceCardGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [
      Color(0xFFFFFFFF),
      Color(0xFFFAF8F6),
    ],
  );

  static const LinearGradient aiBadgeGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [
      Color(0xFF650015),
      Color(0xFF8C1D36),
    ],
  );
}
