import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../data/models/resume_model.dart';
import '../../../state/resume_state.dart';
import '../../widgets/buttons/app_buttons.dart';
import '../../widgets/inputs/app_inputs.dart';

class ResumeBuilderScreen extends StatefulWidget {
  const ResumeBuilderScreen({super.key});

  @override
  State<ResumeBuilderScreen> createState() => _ResumeBuilderScreenState();
}

class _ResumeBuilderScreenState extends State<ResumeBuilderScreen> {
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _roleController = TextEditingController();
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _phoneController = TextEditingController();
  final TextEditingController _locationController = TextEditingController();
  final TextEditingController _summaryController = TextEditingController();
  final TextEditingController _newSkillController = TextEditingController();

  @override
  void initState() {
    super.initState();
    final resume = Provider.of<ResumeState>(context, listen: false).resume;
    _nameController.text = resume.fullName;
    _roleController.text = resume.targetRole;
    _emailController.text = resume.email;
    _phoneController.text = resume.phone;
    _locationController.text = resume.location;
    _summaryController.text = resume.summary;
  }

  @override
  Widget build(BuildContext context) {
    final resumeState = Provider.of<ResumeState>(context);
    final resume = resumeState.resume;
    final isDesktop = ResponsiveLayout.isDesktop(context);

    return Scaffold(
      backgroundColor: AppColors.warmWhite,
      body: Column(
        children: [
          // Sub-header Toolbar
          _buildToolbar(resumeState, resume),

          // Main 3-Column Studio Workspace
          Expanded(
            child: isDesktop
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Column 1: Sections Navigator & Form Editor
                      SizedBox(
                        width: 380,
                        child: _buildSectionsFormEditor(resumeState, resume),
                      ),
                      const VerticalDivider(width: 1, color: AppColors.border),

                      // Column 2: Live ATS Document Preview
                      Expanded(
                        child: _buildLiveDocumentCanvas(resumeState, resume),
                      ),
                      const VerticalDivider(width: 1, color: AppColors.border),

                      // Column 3: AI Assistant & Design Customization Panel
                      SizedBox(
                        width: 320,
                        child: _buildRightControlsPanel(resumeState, resume),
                      ),
                    ],
                  )
                : SingleChildScrollView(
                    child: Column(
                      children: [
                        _buildSectionsFormEditor(resumeState, resume),
                        const Divider(height: 1, color: AppColors.border),
                        _buildLiveDocumentCanvas(resumeState, resume),
                        const Divider(height: 1, color: AppColors.border),
                        _buildRightControlsPanel(resumeState, resume),
                      ],
                    ),
                  ),
          ),
        ],
      ),
    );
  }

  Widget _buildToolbar(ResumeState resumeState, ResumeModel resume) {
    return Container(
      height: 54,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border(bottom: BorderSide(color: AppColors.border)),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Text(
                "Resume Studio",
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
              AppSpacing.h12,
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.softSurface,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.border),
                ),
                child: Text(
                  "Silicon Architect v3.2",
                  style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textSecondary),
                ),
              ),
            ],
          ),
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.verified_outlined, size: 14, color: AppColors.primaryBurgundy),
                    AppSpacing.h6,
                    Text(
                      "ATS Score: ${resume.atsScore}/100",
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: AppColors.primaryBurgundy,
                      ),
                    ),
                  ],
                ),
              ),
              AppSpacing.h16,
              AppButton.secondary(
                text: "Export PDF",
                size: AppButtonSize.sm,
                icon: Icons.download_rounded,
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text("ATS-optimized PDF compiled and downloaded successfully!"),
                      backgroundColor: AppColors.success,
                    ),
                  );
                },
              ),
              AppSpacing.h8,
              AppButton.primary(
                text: "Save Changes",
                size: AppButtonSize.sm,
                icon: Icons.save_outlined,
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text("All resume modifications synced to cloud storage!"),
                      backgroundColor: AppColors.primaryBurgundy,
                    ),
                  );
                },
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildSectionsFormEditor(ResumeState resumeState, ResumeModel resume) {
    return Container(
      color: AppColors.white,
      child: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          Text(
            "CONTENT SECTIONS",
            style: GoogleFonts.inter(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.8,
              color: AppColors.textTertiary,
            ),
          ),
          AppSpacing.v16,

          // 1. Personal Information
          _SectionAccordion(
            title: "Personal Information",
            icon: Icons.person_outline_rounded,
            isInitialOpen: true,
            child: Column(
              children: [
                AppTextField(
                  label: "Full Name",
                  controller: _nameController,
                  onChanged: (val) => resumeState.updatePersonalInfo(fullName: val),
                ),
                AppSpacing.v10,
                AppTextField(
                  label: "Target Title / Role",
                  controller: _roleController,
                  onChanged: (val) => resumeState.updatePersonalInfo(targetRole: val),
                ),
                AppSpacing.v10,
                AppTextField(
                  label: "Email Address",
                  controller: _emailController,
                  onChanged: (val) => resumeState.updatePersonalInfo(email: val),
                ),
                AppSpacing.v10,
                AppTextField(
                  label: "Phone Number",
                  controller: _phoneController,
                  onChanged: (val) => resumeState.updatePersonalInfo(phone: val),
                ),
                AppSpacing.v10,
                AppTextField(
                  label: "Location",
                  controller: _locationController,
                  onChanged: (val) => resumeState.updatePersonalInfo(location: val),
                ),
              ],
            ),
          ),
          AppSpacing.v12,

          // 2. Executive Summary
          _SectionAccordion(
            title: "Executive Summary",
            icon: Icons.article_outlined,
            isInitialOpen: true,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                AppTextField(
                  hintText: "Enter your professional impact summary...",
                  controller: _summaryController,
                  maxLines: 4,
                  onChanged: (val) => resumeState.updateSummary(val),
                ),
                AppSpacing.v8,
                InkWell(
                  onTap: () {
                    final enhanced =
                        "High-velocity Full Stack Architect with 6+ years orchestrating distributed microservices, scalable Flutter/React frontends, and low-latency inference pipelines. Reduced cloud latency by 38% while scaling SaaS architectures to 2.4M monthly active users.";
                    _summaryController.text = enhanced;
                    resumeState.updateSummary(enhanced);
                  },
                  child: Row(
                    children: [
                      const Icon(Icons.auto_awesome_rounded, size: 14, color: AppColors.primaryBurgundy),
                      AppSpacing.h6,
                      Text(
                        "AI Rewrite with Quantified Metrics",
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: AppColors.primaryBurgundy,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          AppSpacing.v12,

          // 3. Experience Items
          _SectionAccordion(
            title: "Work Experience (${resume.experiences.length})",
            icon: Icons.work_outline_rounded,
            isInitialOpen: true,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                ...resume.experiences.asMap().entries.map((entry) {
                  final expIdx = entry.key;
                  final exp = entry.value;

                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.warmWhite,
                      borderRadius: AppSpacing.roundedMd,
                      border: Border.all(color: AppColors.borderLight),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          exp.role,
                          style: GoogleFonts.inter(fontSize: 13.5, fontWeight: FontWeight.w700, color: AppColors.textPrimary),
                        ),
                        Text(
                          "${exp.company} • ${exp.period}",
                          style: GoogleFonts.inter(fontSize: 12, color: AppColors.textSecondary),
                        ),
                        AppSpacing.v8,
                        ...exp.bullets.asMap().entries.map((bEntry) {
                          final bIdx = bEntry.key;
                          final bullet = bEntry.value;

                          return Padding(
                            padding: const EdgeInsets.only(bottom: 6),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text("• ", style: TextStyle(color: AppColors.primaryBurgundy)),
                                Expanded(
                                  child: Text(
                                    bullet,
                                    style: GoogleFonts.inter(fontSize: 12, height: 1.4, color: AppColors.textPrimary),
                                  ),
                                ),
                                AppSpacing.h4,
                                IconButton(
                                  icon: const Icon(Icons.auto_awesome_rounded, size: 14, color: AppColors.primaryBurgundy),
                                  padding: EdgeInsets.zero,
                                  constraints: const BoxConstraints(),
                                  tooltip: "AI Polish Bullet",
                                  onPressed: () => resumeState.aiEnhanceBullet(expIdx, bIdx),
                                ),
                              ],
                            ),
                          );
                        }),
                      ],
                    ),
                  );
                }),
              ],
            ),
          ),
          AppSpacing.v12,

          // 4. Technical Skills
          _SectionAccordion(
            title: "Technical Skills (${resume.skills.length})",
            icon: Icons.code_rounded,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: AppTextField(
                        controller: _newSkillController,
                        hintText: "Add skill (e.g. Kubernetes, Redis)...",
                      ),
                    ),
                    AppSpacing.h8,
                    AppButton.primary(
                      text: "Add",
                      size: AppButtonSize.sm,
                      onPressed: () {
                        resumeState.addSkill(_newSkillController.text.trim());
                        _newSkillController.clear();
                      },
                    ),
                  ],
                ),
                AppSpacing.v12,
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: resume.skills.map((s) {
                    return Chip(
                      label: Text(s, style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textPrimary)),
                      deleteIcon: const Icon(Icons.close_rounded, size: 14),
                      onDeleted: () => resumeState.removeSkill(s),
                      backgroundColor: AppColors.softSurface,
                      shape: RoundedRectangleBorder(borderRadius: AppSpacing.roundedPill),
                      side: const BorderSide(color: AppColors.border),
                    );
                  }).toList(),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLiveDocumentCanvas(ResumeState resumeState, ResumeModel resume) {
    return Container(
      color: AppColors.softSurface,
      padding: const EdgeInsets.all(28),
      child: Center(
        child: SingleChildScrollView(
          child: Container(
            width: 680,
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: AppSpacing.roundedSm,
              border: Border.all(color: AppColors.border),
              boxShadow: AppShadows.cardHover,
            ),
            padding: const EdgeInsets.all(44),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Resume Header
                Text(
                  resume.fullName,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 24,
                    fontWeight: FontWeight.w800,
                    letterSpacing: -0.5,
                    color: AppColors.textPrimary,
                  ),
                ),
                AppSpacing.v4,
                Text(
                  resume.targetRole,
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
                AppSpacing.v6,
                Text(
                  "${resume.location}  |  ${resume.email}  |  ${resume.phone}",
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    color: AppColors.textTertiary,
                  ),
                ),
                AppSpacing.v16,
                const Divider(color: AppColors.border, height: 1),
                AppSpacing.v16,

                // Professional Summary
                _CanvasSectionHeading(title: "EXECUTIVE SUMMARY"),
                AppSpacing.v6,
                Text(
                  resume.summary,
                  style: GoogleFonts.inter(fontSize: 12.5, height: 1.55, color: AppColors.textPrimary),
                ),
                AppSpacing.v20,

                // Work Experience
                _CanvasSectionHeading(title: "PROFESSIONAL EXPERIENCE"),
                AppSpacing.v12,
                ...resume.experiences.map((exp) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              exp.role,
                              style: GoogleFonts.inter(fontSize: 13.5, fontWeight: FontWeight.w700, color: AppColors.textPrimary),
                            ),
                            Text(
                              exp.period,
                              style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w500, color: AppColors.textTertiary),
                            ),
                          ],
                        ),
                        Text(
                          "${exp.company} — ${exp.location}",
                          style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w500, color: AppColors.primaryBurgundy),
                        ),
                        AppSpacing.v6,
                        ...exp.bullets.map((b) {
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 4),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text("• ", style: TextStyle(color: AppColors.textSecondary)),
                                Expanded(
                                  child: Text(
                                    b,
                                    style: GoogleFonts.inter(fontSize: 12, height: 1.45, color: AppColors.textPrimary),
                                  ),
                                ),
                              ],
                            ),
                          );
                        }),
                      ],
                    ),
                  );
                }),

                // Technical Skills
                _CanvasSectionHeading(title: "TECHNICAL COMPETENCIES"),
                AppSpacing.v8,
                Text(
                  resume.skills.join("  •  "),
                  style: GoogleFonts.inter(fontSize: 12, height: 1.5, color: AppColors.textPrimary),
                ),
                AppSpacing.v20,

                // Education
                _CanvasSectionHeading(title: "EDUCATION"),
                AppSpacing.v8,
                ...resume.educations.map((edu) {
                  return Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(edu.degree, style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w700, color: AppColors.textPrimary)),
                          Text(edu.institution, style: GoogleFonts.inter(fontSize: 12, color: AppColors.textSecondary)),
                        ],
                      ),
                      Text(edu.period, style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary)),
                    ],
                  );
                }),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildRightControlsPanel(ResumeState resumeState, ResumeModel resume) {
    return Container(
      color: AppColors.white,
      child: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          Text(
            "AI ASSISTANT & STYLING",
            style: GoogleFonts.inter(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.8,
              color: AppColors.textTertiary,
            ),
          ),
          AppSpacing.v16,

          // Real-time ATS Score Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.burgundyTint,
              borderRadius: AppSpacing.roundedMd,
              border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("ATS READINESS", style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
                    Text("${resume.atsScore}/100", style: GoogleFonts.plusJakartaSans(fontSize: 16, fontWeight: FontWeight.w800, color: AppColors.primaryBurgundy)),
                  ],
                ),
                AppSpacing.v8,
                ClipRRect(
                  borderRadius: AppSpacing.roundedPill,
                  child: LinearProgressIndicator(
                    value: resume.atsScore / 100,
                    minHeight: 6,
                    backgroundColor: AppColors.white,
                    valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primaryBurgundy),
                  ),
                ),
              ],
            ),
          ),
          AppSpacing.v20,

          // Template Selector
          Text("Active Template", style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textPrimary)),
          AppSpacing.v8,
          DropdownButtonFormField<String>(
            value: resume.selectedTemplate,
            decoration: const InputDecoration(contentPadding: EdgeInsets.symmetric(horizontal: 12, vertical: 10)),
            items: const [
              DropdownMenuItem(value: 'modern_executive', child: Text("Executive Burgundy (ATS)")),
              DropdownMenuItem(value: 'silicon_minimal', child: Text("Silicon Minimalist")),
              DropdownMenuItem(value: 'tech_architect', child: Text("Tech Architect")),
            ],
            onChanged: (val) {
              if (val != null) resumeState.updateTemplate(val);
            },
          ),
          AppSpacing.v20,

          // Accent Color
          Text("Primary Brand Accent", style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textPrimary)),
          AppSpacing.v10,
          Row(
            children: [
              _ColorDot(color: AppColors.primaryBurgundy, isSelected: true, onTap: () {}),
              AppSpacing.h8,
              _ColorDot(color: const Color(0xFF1E3A8A), isSelected: false, onTap: () {}),
              AppSpacing.h8,
              _ColorDot(color: const Color(0xFF134E4A), isSelected: false, onTap: () {}),
              AppSpacing.h8,
              _ColorDot(color: AppColors.deepNeutral, isSelected: false, onTap: () {}),
            ],
          ),
          AppSpacing.v24,

          // AI Action Buttons
          Text("One-Click AI Optimizations", style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textPrimary)),
          AppSpacing.v10,
          AppButton.secondary(
            text: "Inject High-Impact Metrics",
            size: AppButtonSize.sm,
            isFullWidth: true,
            icon: Icons.auto_awesome_rounded,
            onPressed: () => resumeState.aiEnhanceBullet(0, 0),
          ),
          AppSpacing.v8,
          AppButton.secondary(
            text: "Align With Job Description",
            size: AppButtonSize.sm,
            isFullWidth: true,
            icon: Icons.sync_alt_rounded,
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(
                  content: Text("Aligned keywords with Senior Full-Stack Cloud Architect requisitions."),
                  backgroundColor: AppColors.primaryBurgundy,
                ),
              );
            },
          ),
        ],
      ),
    );
  }
}

class _SectionAccordion extends StatefulWidget {
  final String title;
  final IconData icon;
  final Widget child;
  final bool isInitialOpen;

  const _SectionAccordion({
    required this.title,
    required this.icon,
    required this.child,
    this.isInitialOpen = false,
  });

  @override
  State<_SectionAccordion> createState() => _SectionAccordionState();
}

class _SectionAccordionState extends State<_SectionAccordion> {
  late bool _isOpen;

  @override
  void initState() {
    super.initState();
    _isOpen = widget.isInitialOpen;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedMd,
        border: Border.all(color: _isOpen ? AppColors.primaryBurgundy.withOpacity(0.4) : AppColors.border),
      ),
      child: Column(
        children: [
          InkWell(
            borderRadius: AppSpacing.roundedMd,
            onTap: () => setState(() => _isOpen = !_isOpen),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              child: Row(
                children: [
                  Icon(widget.icon, size: 18, color: AppColors.primaryBurgundy),
                  AppSpacing.h12,
                  Expanded(
                    child: Text(
                      widget.title,
                      style: GoogleFonts.inter(fontSize: 13.5, fontWeight: FontWeight.w600, color: AppColors.textPrimary),
                    ),
                  ),
                  Icon(
                    _isOpen ? Icons.keyboard_arrow_up_rounded : Icons.keyboard_arrow_down_rounded,
                    color: AppColors.textTertiary,
                    size: 18,
                  ),
                ],
              ),
            ),
          ),
          if (_isOpen)
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
              child: widget.child,
            ),
        ],
      ),
    );
  }
}

class _CanvasSectionHeading extends StatelessWidget {
  final String title;

  const _CanvasSectionHeading({required this.title});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: GoogleFonts.inter(
            fontSize: 11.5,
            fontWeight: FontWeight.w800,
            letterSpacing: 0.8,
            color: AppColors.primaryBurgundy,
          ),
        ),
        AppSpacing.v4,
        const Divider(color: AppColors.border, height: 1),
      ],
    );
  }
}

class _ColorDot extends StatelessWidget {
  final Color color;
  final bool isSelected;
  final VoidCallback onTap;

  const _ColorDot({required this.color, required this.isSelected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 24,
        height: 24,
        decoration: BoxDecoration(
          color: color,
          shape: BoxShape.circle,
          border: isSelected ? Border.all(color: AppColors.primaryBurgundy, width: 2) : null,
        ),
      ),
    );
  }
}
