import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../state/app_state.dart';
import '../../../widgets/buttons/app_buttons.dart';

class FinalCtaSection extends StatelessWidget {
  const FinalCtaSection({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 80 : 48,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: Container(
          padding: EdgeInsets.symmetric(
            vertical: isDesktop ? 64 : 40,
            horizontal: isDesktop ? 56 : 28,
          ),
          decoration: BoxDecoration(
            gradient: AppColors.burgundyHeroGradient,
            borderRadius: AppSpacing.roundedXl,
            boxShadow: AppShadows.burgundyGlow,
          ),
          child: Column(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                decoration: BoxDecoration(
                  color: AppColors.white.withOpacity(0.12),
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.white.withOpacity(0.2)),
                ),
                child: Text(
                  "ACCELERATE YOUR TRAJECTORY",
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.8,
                    color: AppColors.white,
                  ),
                ),
              ),
              AppSpacing.v20,
              Text(
                "Build the Career You're Capable Of.",
                style: GoogleFonts.plusJakartaSans(
                  fontSize: isDesktop ? 40 : 28,
                  fontWeight: FontWeight.w800,
                  letterSpacing: -0.8,
                  color: AppColors.white,
                ),
                textAlign: TextAlign.center,
              ),
              AppSpacing.v16,
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 580),
                child: Text(
                  "Join 2.4 million candidates and top engineering institutions using Hirevix to craft verified ATS resumes, diagnose skill gaps, and land high-impact roles.",
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    height: 1.55,
                    color: AppColors.warmWhite.withOpacity(0.85),
                  ),
                  textAlign: TextAlign.center,
                ),
              ),
              AppSpacing.v32,
              Wrap(
                spacing: 16,
                runSpacing: 12,
                alignment: WrapAlignment.center,
                children: [
                  AppButton(
                    text: "Create Your Resume Free",
                    size: AppButtonSize.lg,
                    icon: Icons.edit_document,
                    onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
                  ),
                  AppButton.ghost(
                    text: "Explore Enterprise Solutions",
                    size: AppButtonSize.lg,
                    trailingIcon: Icons.arrow_forward_rounded,
                    onPressed: () => appState.navigateTo(AppScreen.organizations),
                  ),
                ],
              ),
              AppSpacing.v20,
              Text(
                "Free Forever  •  No Credit Card Required  •  Instant PDF Export",
                style: GoogleFonts.inter(
                  fontSize: 12,
                  color: AppColors.warmWhite.withOpacity(0.7),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
