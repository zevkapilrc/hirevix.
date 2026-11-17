import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../state/app_state.dart';

class GlobalFooter extends StatelessWidget {
  const GlobalFooter({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Container(
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border(top: BorderSide(color: AppColors.border, width: 1)),
      ),
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 64 : 40,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: Column(
          children: [
            // Top Grid Columns
            Wrap(
              spacing: 32,
              runSpacing: 32,
              alignment: WrapAlignment.spaceBetween,
              children: [
                // Col 1: Brand & Status
                SizedBox(
                  width: isDesktop ? 300 : double.infinity,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            width: 30,
                            height: 30,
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
                          AppSpacing.h10,
                          Text(
                            "HIREVIX",
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 18,
                              fontWeight: FontWeight.w900,
                              letterSpacing: 0.5,
                              color: AppColors.primaryBurgundy,
                            ),
                          ),
                        ],
                      ),
                      AppSpacing.v16,
                      Text(
                        "AI-powered Career Intelligence & Workforce Platform. Engineered for students, ambitious engineers, and enterprise talent ecosystems.",
                        style: GoogleFonts.inter(
                          fontSize: 13.5,
                          height: 1.55,
                          color: AppColors.textSecondary,
                        ),
                      ),
                      AppSpacing.v20,
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                        decoration: BoxDecoration(
                          color: AppColors.softSurface,
                          borderRadius: AppSpacing.roundedPill,
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Container(
                              width: 7,
                              height: 7,
                              decoration: const BoxDecoration(
                                color: AppColors.success,
                                shape: BoxShape.circle,
                              ),
                            ),
                            AppSpacing.h8,
                            Flexible(
                              child: Text(
                                "All Systems Operational (99.98%)",
                                style: GoogleFonts.inter(
                                  fontSize: 11.5,
                                  fontWeight: FontWeight.w500,
                                  color: AppColors.textSecondary,
                                ),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),

                // Col 2: Resume & Document AI
                _FooterColumn(
                  title: "RESUME AI",
                  links: [
                    _FooterLink("Resume Builder", () => appState.navigateTo(AppScreen.resumeBuilder)),
                    _FooterLink("ATS Analyzer", () => appState.navigateTo(AppScreen.resumeAnalyzer)),
                    _FooterLink("Resume Templates", () => appState.navigateTo(AppScreen.templates)),
                    _FooterLink("Cover Letter Generator", () => appState.navigateTo(AppScreen.templates)),
                    _FooterLink("LinkedIn Optimization", () => appState.navigateTo(AppScreen.templates)),
                  ],
                ),

                // Col 3: Career Tools
                _FooterColumn(
                  title: "CAREER TOOLS",
                  links: [
                    _FooterLink("Job Discovery", () => appState.navigateTo(AppScreen.jobs)),
                    _FooterLink("Career Trajectory", () => appState.navigateTo(AppScreen.careerPath)),
                    _FooterLink("Skill Gap Analysis", () => appState.navigateTo(AppScreen.skillGap)),
                    _FooterLink("Mock Interview Prep", () => appState.navigateTo(AppScreen.interview)),
                    _FooterLink("Learning Hub", () => appState.navigateTo(AppScreen.learning)),
                  ],
                ),

                // Col 4: Solutions & Enterprise
                _FooterColumn(
                  title: "SOLUTIONS",
                  links: [
                    _FooterLink("For Universities", () => appState.navigateTo(AppScreen.organizations)),
                    _FooterLink("For Enterprises", () => appState.navigateTo(AppScreen.organizations)),
                    _FooterLink("Placement Cell Hub", () => appState.navigateTo(AppScreen.organizations)),
                    _FooterLink("Pricing & Plans", () => appState.navigateTo(AppScreen.pricing)),
                    _FooterLink("About Hirevix", () => appState.navigateTo(AppScreen.about)),
                  ],
                ),
              ],
            ),

            AppSpacing.v48,
            const Divider(color: AppColors.borderLight, height: 1),
            AppSpacing.v24,

            // Bottom Bar: Copyright & Compliance
            Wrap(
              alignment: WrapAlignment.spaceBetween,
              runSpacing: 12,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Text(
                  "© ${DateTime.now().year} Hirevix Intelligence Inc. All rights reserved.",
                  style: GoogleFonts.inter(
                    fontSize: 12.5,
                    color: AppColors.textTertiary,
                  ),
                ),
                Wrap(
                  spacing: 16,
                  runSpacing: 8,
                  children: [
                    Text(
                      "SOC2 Type II Certified",
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        fontWeight: FontWeight.w500,
                        color: AppColors.textTertiary,
                      ),
                    ),
                    Text(
                      "Privacy Policy",
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                    ),
                    Text(
                      "Terms of Service",
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _FooterLink {
  final String label;
  final VoidCallback onTap;

  _FooterLink(this.label, this.onTap);
}

class _FooterColumn extends StatelessWidget {
  final String title;
  final List<_FooterLink> links;

  const _FooterColumn({required this.title, required this.links});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: GoogleFonts.inter(
            fontSize: 11.5,
            fontWeight: FontWeight.w700,
            letterSpacing: 0.8,
            color: AppColors.textTertiary,
          ),
        ),
        AppSpacing.v16,
        ...links.map((link) {
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: InkWell(
              onTap: link.onTap,
              hoverColor: Colors.transparent,
              child: Text(
                link.label,
                style: GoogleFonts.inter(
                  fontSize: 13.5,
                  color: AppColors.textSecondary,
                ),
              ),
            ),
          );
        }),
      ],
    );
  }
}
