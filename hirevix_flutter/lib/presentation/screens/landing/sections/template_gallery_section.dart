import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/app_shadows.dart';
import '../../../../core/theme/app_spacing.dart';
import '../../../../core/theme/app_typography.dart';
import '../../../../core/responsive/responsive_layout.dart';
import '../../../../data/models/template_model.dart';
import '../../../../state/app_state.dart';
import '../../../../state/resume_state.dart';
import '../../../widgets/buttons/app_buttons.dart';
import '../../../widgets/inputs/app_inputs.dart';

class TemplateGallerySection extends StatefulWidget {
  const TemplateGallerySection({super.key});

  @override
  State<TemplateGallerySection> createState() => _TemplateGallerySectionState();
}

class _TemplateGallerySectionState extends State<TemplateGallerySection> {
  String _selectedCategory = 'All';

  final List<String> _categories = [
    'All',
    'ATS-Friendly',
    'Modern',
    'Executive',
    'Minimal',
    'Creative',
  ];

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final resumeState = Provider.of<ResumeState>(context, listen: false);
    final isDesktop = ResponsiveLayout.isDesktop(context);
    final templates = TemplateModel.mockTemplates();

    final filtered = _selectedCategory == 'All'
        ? templates
        : templates.where((t) => t.category == _selectedCategory).toList();

    return Container(
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 80 : 48,
        horizontal: 24,
      ),
      child: MaxWidthContainer(
        child: Column(
          children: [
            // Section Tag & Header
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.burgundyTint,
                borderRadius: AppSpacing.roundedPill,
              ),
              child: Text(
                "CURATED TEMPLATE MARKETPLACE",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: AppColors.primaryBurgundy,
                ),
              ),
            ),
            AppSpacing.v12,
            Text(
              "Templates Built for Parsers and Humans",
              style: AppTypography.headingXl,
              textAlign: TextAlign.center,
            ),
            AppSpacing.v12,
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 600),
              child: Text(
                "Every layout adheres to strict typography, margin, and metadata standards so your application passes through automated filters without formatting distortion.",
                style: AppTypography.bodyM,
                textAlign: TextAlign.center,
              ),
            ),
            AppSpacing.v32,

            // Filter Chips
            Wrap(
              spacing: 8,
              runSpacing: 8,
              alignment: WrapAlignment.center,
              children: _categories.map((cat) {
                return AppFilterChip(
                  label: cat,
                  isSelected: _selectedCategory == cat,
                  onSelected: (_) => setState(() => _selectedCategory = cat),
                );
              }).toList(),
            ),
            AppSpacing.v40,

            // Template Cards Grid
            LayoutBuilder(
              builder: (context, constraints) {
                final double width = constraints.maxWidth;
                final int crossAxisCount = width > 1024 ? 3 : (width > 640 ? 2 : 1);
                final double itemWidth = (width - ((crossAxisCount - 1) * 24)) / crossAxisCount;

                return Wrap(
                  spacing: 24,
                  runSpacing: 24,
                  children: filtered.map((tpl) {
                    return SizedBox(
                      width: itemWidth,
                      child: _TemplateCard(
                        template: tpl,
                        onUseTemplate: () {
                          resumeState.updateTemplate(tpl.id);
                          appState.navigateTo(AppScreen.resumeBuilder);
                        },
                      ),
                    );
                  }).toList(),
                );
              },
            ),
            AppSpacing.v40,

            // Explore All CTA
            AppButton.secondary(
              text: "Browse All 32+ Templates",
              trailingIcon: Icons.arrow_forward_rounded,
              onPressed: () => appState.navigateTo(AppScreen.templates),
            ),
          ],
        ),
      ),
    );
  }
}

class _TemplateCard extends StatefulWidget {
  final TemplateModel template;
  final VoidCallback onUseTemplate;

  const _TemplateCard({required this.template, required this.onUseTemplate});

  @override
  State<_TemplateCard> createState() => _TemplateCardState();
}

class _TemplateCardState extends State<_TemplateCard> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final tpl = widget.template;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        decoration: BoxDecoration(
          color: AppColors.white,
          borderRadius: AppSpacing.roundedLg,
          border: Border.all(
            color: _isHovered ? AppColors.primaryBurgundy : AppColors.border,
            width: _isHovered ? 1.5 : 1,
          ),
          boxShadow: _isHovered ? AppShadows.cardHover : AppShadows.card,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Miniature Document Preview Mock
            Container(
              height: 220,
              decoration: BoxDecoration(
                color: AppColors.softSurface,
                borderRadius: const BorderRadius.vertical(top: Radius.circular(13)),
              ),
              padding: const EdgeInsets.all(20),
              child: Center(
                child: Container(
                  width: 170,
                  height: 200,
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: AppSpacing.roundedSm,
                    boxShadow: AppShadows.subtle,
                    border: Border.all(color: AppColors.borderLight),
                  ),
                  padding: const EdgeInsets.all(12),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Mini header bar
                      Container(
                        height: 5,
                        width: 80,
                        color: Color(int.parse(tpl.primaryColorHex.replaceFirst('#', '0xFF'))),
                      ),
                      AppSpacing.v6,
                      Container(height: 3, width: 110, color: AppColors.border),
                      AppSpacing.v4,
                      Container(height: 3, width: 90, color: AppColors.borderLight),
                      AppSpacing.v10,
                      const Divider(height: 1, color: AppColors.borderLight),
                      AppSpacing.v8,
                      Container(height: 4, width: 60, color: AppColors.textTertiary),
                      AppSpacing.v4,
                      Container(height: 3, width: 140, color: AppColors.borderLight),
                      AppSpacing.v3,
                      Container(height: 3, width: 130, color: AppColors.borderLight),
                      AppSpacing.v8,
                      Container(height: 4, width: 50, color: AppColors.textTertiary),
                      AppSpacing.v4,
                      Container(height: 3, width: 135, color: AppColors.borderLight),
                      AppSpacing.v3,
                      Container(height: 3, width: 120, color: AppColors.borderLight),
                    ],
                  ),
                ),
              ),
            ),

            // Card Metadata & Actions
            Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          tpl.title,
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                            color: AppColors.textPrimary,
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      AppSpacing.h8,
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                        decoration: BoxDecoration(
                          color: AppColors.burgundyTint,
                          borderRadius: AppSpacing.roundedPill,
                        ),
                        child: Text(
                          "${tpl.atsScore}% ATS",
                          style: GoogleFonts.inter(
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            color: AppColors.primaryBurgundy,
                          ),
                        ),
                      ),
                    ],
                  ),
                  AppSpacing.v6,
                  Text(
                    tpl.description,
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      height: 1.45,
                      color: AppColors.textSecondary,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  AppSpacing.v16,
                  AppButton.primary(
                    text: "Use Template",
                    isFullWidth: true,
                    size: AppButtonSize.sm,
                    onPressed: widget.onUseTemplate,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
