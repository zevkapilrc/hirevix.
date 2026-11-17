import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../data/models/template_model.dart';
import '../../../state/app_state.dart';
import '../../../state/resume_state.dart';
import '../../widgets/buttons/app_buttons.dart';
import '../../widgets/inputs/app_inputs.dart';

class TemplatesScreen extends StatefulWidget {
  const TemplatesScreen({super.key});

  @override
  State<TemplatesScreen> createState() => _TemplatesScreenState();
}

class _TemplatesScreenState extends State<TemplatesScreen> {
  String _selectedCategory = 'All';
  String _searchQuery = '';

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
    final allTemplates = TemplateModel.mockTemplates();

    final filtered = allTemplates.where((t) {
      final matchesCategory = _selectedCategory == 'All' || t.category == _selectedCategory;
      final matchesQuery = _searchQuery.isEmpty ||
          t.title.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          t.description.toLowerCase().contains(_searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    }).toList();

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
                "Curated Resume & Document Templates",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "32+ Fortune 500 ATS-compatible templates engineered for high readability and automated recruiter scoring.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Search & Filter Bar
              Row(
                children: [
                  Expanded(
                    child: AppSearchBar(
                      hintText: "Search templates by name, style, or industry...",
                      onChanged: (val) => setState(() => _searchQuery = val),
                    ),
                  ),
                ],
              ),
              AppSpacing.v16,

              // Category Filter Chips
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _categories.map((cat) {
                  return AppFilterChip(
                    label: cat,
                    isSelected: _selectedCategory == cat,
                    onSelected: (_) => setState(() => _selectedCategory = cat),
                  );
                }).toList(),
              ),
              AppSpacing.v32,

              // Template Grid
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
                        child: _FullTemplateMarketplaceCard(
                          template: tpl,
                          onUse: () {
                            resumeState.updateTemplate(tpl.id);
                            appState.navigateTo(AppScreen.resumeBuilder);
                          },
                        ),
                      );
                    }).toList(),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _FullTemplateMarketplaceCard extends StatefulWidget {
  final TemplateModel template;
  final VoidCallback onUse;

  const _FullTemplateMarketplaceCard({required this.template, required this.onUse});

  @override
  State<_FullTemplateMarketplaceCard> createState() => _FullTemplateMarketplaceCardState();
}

class _FullTemplateMarketplaceCardState extends State<_FullTemplateMarketplaceCard> {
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
            // Preview thumbnail
            Container(
              height: 240,
              decoration: const BoxDecoration(
                color: AppColors.softSurface,
                borderRadius: BorderRadius.vertical(top: Radius.circular(13)),
              ),
              padding: const EdgeInsets.all(24),
              child: Center(
                child: Container(
                  width: 175,
                  height: 220,
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: AppSpacing.roundedSm,
                    boxShadow: AppShadows.card,
                    border: Border.all(color: AppColors.borderLight),
                  ),
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(height: 5, width: 90, color: Color(int.parse(tpl.primaryColorHex.replaceFirst('#', '0xFF')))),
                      AppSpacing.v6,
                      Container(height: 3, width: 120, color: AppColors.border),
                      AppSpacing.v4,
                      Container(height: 3, width: 100, color: AppColors.borderLight),
                      AppSpacing.v10,
                      const Divider(height: 1, color: AppColors.borderLight),
                      AppSpacing.v8,
                      Container(height: 4, width: 60, color: AppColors.textTertiary),
                      AppSpacing.v4,
                      Container(height: 3, width: 145, color: AppColors.borderLight),
                      AppSpacing.v3,
                      Container(height: 3, width: 130, color: AppColors.borderLight),
                      AppSpacing.v10,
                      Container(height: 4, width: 50, color: AppColors.textTertiary),
                      AppSpacing.v4,
                      Container(height: 3, width: 140, color: AppColors.borderLight),
                    ],
                  ),
                ),
              ),
            ),

            // Details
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
                  Row(
                    children: [
                      Expanded(
                        child: AppButton.primary(
                          text: "Use Template",
                          size: AppButtonSize.sm,
                          onPressed: widget.onUse,
                        ),
                      ),
                    ],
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
