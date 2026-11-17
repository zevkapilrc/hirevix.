import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../widgets/buttons/app_buttons.dart';

class OrganizationsScreen extends StatefulWidget {
  const OrganizationsScreen({super.key});

  @override
  State<OrganizationsScreen> createState() => _OrganizationsScreenState();
}

class _OrganizationsScreenState extends State<OrganizationsScreen> {
  int _activeTab = 0; // 0: Universities, 1: Enterprises

  @override
  Widget build(BuildContext context) {
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Scaffold(
      backgroundColor: AppColors.warmWhite,
      body: SingleChildScrollView(
        padding: EdgeInsets.symmetric(
          vertical: isDesktop ? 48 : 28,
          horizontal: 24,
        ),
        child: MaxWidthContainer(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Text(
                "Organizations & Enterprise Solutions",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Institutional workforce intelligence, campus placement ecosystems, and internal talent mobility infrastructure.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v28,

              // Segmented Toggle Tabs
              Container(
                padding: const EdgeInsets.all(4),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: AppSpacing.roundedMd,
                  border: Border.all(color: AppColors.border),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    _TabItem(
                      title: "For Universities & Colleges",
                      icon: Icons.account_balance_outlined,
                      isActive: _activeTab == 0,
                      onTap: () => setState(() => _activeTab = 0),
                    ),
                    _TabItem(
                      title: "For Enterprises & Corporations",
                      icon: Icons.business_rounded,
                      isActive: _activeTab == 1,
                      onTap: () => setState(() => _activeTab = 1),
                    ),
                  ],
                ),
              ),
              AppSpacing.v32,

              // Active Tab Content
              _activeTab == 0 ? _buildUniversityContent(isDesktop) : _buildEnterpriseContent(isDesktop),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildUniversityContent(bool isDesktop) {
    return Column(
      children: [
        // Main Feature Card
        Container(
          padding: const EdgeInsets.all(36),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: AppSpacing.roundedXl,
            border: Border.all(color: AppColors.border),
            boxShadow: AppShadows.card,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(color: AppColors.burgundyTint, borderRadius: AppSpacing.roundedPill),
                    child: Text("CAMPUS ECOSYSTEM", style: GoogleFonts.inter(fontSize: 10.5, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
                  ),
                  Text("Trusted by 180+ Academic Institutions", style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary)),
                ],
              ),
              AppSpacing.v20,
              Text("Transform Your University Placement Cell Into an AI Engine", style: AppTypography.headingL),
              AppSpacing.v10,
              Text(
                "Provide every enrolled student with automated ATS resume generation, AI mock interviews, and direct employer matching while giving placement officers full visibility over cohort readiness.",
                style: GoogleFonts.inter(fontSize: 14.5, height: 1.55, color: AppColors.textSecondary),
              ),
              AppSpacing.v28,
              const Divider(color: AppColors.borderLight, height: 1),
              AppSpacing.v24,

              Wrap(
                spacing: 24,
                runSpacing: 20,
                children: const [
                  _OrgCapability(title: "Batch Student Verification", desc: "Instantly audit 2,000+ student resumes for formatting flaws and ATS score readiness before campus drives."),
                  _OrgCapability(title: "Placement Cell Automation", desc: "Automate company job shortlisting, eligibility thresholds, and verified student export packets."),
                  _OrgCapability(title: "Institutional Analytics", desc: "Track department-level skill gaps, average interview readiness scores, and placement conversion velocity."),
                ],
              ),
              AppSpacing.v32,

              AppButton.primary(
                text: "Schedule University Demo",
                size: AppButtonSize.lg,
                icon: Icons.calendar_month_outlined,
                onPressed: () {},
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildEnterpriseContent(bool isDesktop) {
    return Column(
      children: [
        Container(
          padding: const EdgeInsets.all(36),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: AppSpacing.roundedXl,
            border: Border.all(color: AppColors.border),
            boxShadow: AppShadows.card,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(color: AppColors.burgundyTint, borderRadius: AppSpacing.roundedPill),
                    child: Text("ENTERPRISE SUITE", style: GoogleFonts.inter(fontSize: 10.5, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
                  ),
                  Text("SOC2 Type II & Single Sign-On (SAML/Okta)", style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary)),
                ],
              ),
              AppSpacing.v20,
              Text("Workforce Intelligence & Internal Talent Mobility", style: AppTypography.headingL),
              AppSpacing.v10,
              Text(
                "Map your organization's engineering skills graph, eliminate costly external hiring by upskilling internal talent, and retain high performers with automated career progression roadmaps.",
                style: GoogleFonts.inter(fontSize: 14.5, height: 1.55, color: AppColors.textSecondary),
              ),
              AppSpacing.v28,
              const Divider(color: AppColors.borderLight, height: 1),
              AppSpacing.v24,

              Wrap(
                spacing: 24,
                runSpacing: 20,
                children: const [
                  _OrgCapability(title: "Enterprise Skill Ontology", desc: "Map team competencies across languages, cloud providers, and architectural patterns in real-time."),
                  _OrgCapability(title: "Internal Mobility Routing", desc: "Match high-performing engineers directly to open internal requisitions before they look elsewhere."),
                  _OrgCapability(title: "Automated Job Calibration", desc: "Generate bias-free, ATS-calibrated engineering job descriptions linked to live market rubrics."),
                ],
              ),
              AppSpacing.v32,

              AppButton.primary(
                text: "Schedule Enterprise Briefing",
                size: AppButtonSize.lg,
                icon: Icons.business_center_outlined,
                onPressed: () {},
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _TabItem extends StatelessWidget {
  final String title;
  final IconData icon;
  final bool isActive;
  final VoidCallback onTap;

  const _TabItem({
    required this.title,
    required this.icon,
    required this.isActive,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
        decoration: BoxDecoration(
          color: isActive ? AppColors.primaryBurgundy : Colors.transparent,
          borderRadius: AppSpacing.roundedSm,
        ),
        child: Row(
          children: [
            Icon(icon, size: 16, color: isActive ? AppColors.white : AppColors.textSecondary),
            AppSpacing.h8,
            Text(
              title,
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: isActive ? FontWeight.w600 : FontWeight.w500,
                color: isActive ? AppColors.white : AppColors.textPrimary,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _OrgCapability extends StatelessWidget {
  final String title;
  final String desc;

  const _OrgCapability({required this.title, required this.desc});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 300,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.check_circle_rounded, size: 16, color: AppColors.primaryBurgundy),
              AppSpacing.h8,
              Expanded(
                child: Text(
                  title,
                  style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700, color: AppColors.textPrimary),
                ),
              ),
            ],
          ),
          AppSpacing.v6,
          Text(desc, style: GoogleFonts.inter(fontSize: 13, height: 1.45, color: AppColors.textSecondary)),
        ],
      ),
    );
  }
}
