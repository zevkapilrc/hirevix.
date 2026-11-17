import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../state/app_state.dart';

class CommandPaletteModal extends StatefulWidget {
  const CommandPaletteModal({super.key});

  @override
  State<CommandPaletteModal> createState() => _CommandPaletteModalState();
}

class _CommandPaletteModalState extends State<CommandPaletteModal> {
  final TextEditingController _controller = TextEditingController();
  String _query = '';

  final List<_CommandItem> _commands = [
    _CommandItem(
      title: "Create New Resume",
      subtitle: "Open AI-assisted resume builder",
      category: "Resume AI",
      icon: Icons.edit_document,
      screen: AppScreen.resumeBuilder,
    ),
    _CommandItem(
      title: "Analyze Current Resume",
      subtitle: "Run 88+ point ATS diagnostics and keyword gaps",
      category: "Resume AI",
      icon: Icons.analytics_outlined,
      screen: AppScreen.resumeAnalyzer,
    ),
    _CommandItem(
      title: "Browse ATS Resume Templates",
      subtitle: "View 32+ Fortune 500 compliant templates",
      category: "Templates",
      icon: Icons.auto_awesome_mosaic_outlined,
      screen: AppScreen.templates,
    ),
    _CommandItem(
      title: "Discover Matching Jobs",
      subtitle: "Filter active roles matching your profile",
      category: "Jobs",
      icon: Icons.work_outline_rounded,
      screen: AppScreen.jobs,
    ),
    _CommandItem(
      title: "Simulate Mock Interview",
      subtitle: "Interactive system architecture and behavioral questions",
      category: "Practice",
      icon: Icons.videocam_outlined,
      screen: AppScreen.interview,
    ),
    _CommandItem(
      title: "View Career Path Trajectory",
      subtitle: "Milestones from Senior to Principal Architect",
      category: "Career",
      icon: Icons.route_outlined,
      screen: AppScreen.careerPath,
    ),
    _CommandItem(
      title: "Analyze Skill Gaps",
      subtitle: "Compare current stack vs target enterprise profile",
      category: "Development",
      icon: Icons.compare_arrows_rounded,
      screen: AppScreen.skillGap,
    ),
    _CommandItem(
      title: "Ask Hirevix Copilot",
      subtitle: "Open conversational AI career assistant",
      category: "AI",
      icon: Icons.auto_awesome_rounded,
      action: (state) => state.toggleAiCopilot(),
    ),
    _CommandItem(
      title: "View Enterprise & University Solutions",
      subtitle: "Workforce intelligence and placement cell tools",
      category: "Organizations",
      icon: Icons.business_rounded,
      screen: AppScreen.organizations,
    ),
    _CommandItem(
      title: "Subscription Plans & Pricing",
      subtitle: "Free, Pro, and Enterprise features",
      category: "Account",
      icon: Icons.workspace_premium_outlined,
      screen: AppScreen.pricing,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
    final filtered = _commands.where((c) {
      if (_query.isEmpty) return true;
      return c.title.toLowerCase().contains(_query.toLowerCase()) ||
          c.subtitle.toLowerCase().contains(_query.toLowerCase()) ||
          c.category.toLowerCase().contains(_query.toLowerCase());
    }).toList();

    return Material(
      color: Colors.black54,
      child: Center(
        child: Container(
          width: 580,
          margin: const EdgeInsets.symmetric(horizontal: 16),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: AppSpacing.roundedXl,
            border: Border.all(color: AppColors.border),
            boxShadow: AppShadows.dropdown,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Search Input Header
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                child: Row(
                  children: [
                    const Icon(Icons.search_rounded, size: 22, color: AppColors.primaryBurgundy),
                    AppSpacing.h12,
                    Expanded(
                      child: TextField(
                        controller: _controller,
                        autofocus: true,
                        onChanged: (val) => setState(() => _query = val),
                        style: GoogleFonts.inter(
                          fontSize: 15,
                          fontWeight: FontWeight.w500,
                          color: AppColors.textPrimary,
                        ),
                        decoration: InputDecoration(
                          hintText: "Type a command or search anything...",
                          hintStyle: GoogleFonts.inter(fontSize: 15, color: AppColors.textTertiary),
                          border: InputBorder.none,
                          enabledBorder: InputBorder.none,
                          focusedBorder: InputBorder.none,
                          contentPadding: EdgeInsets.zero,
                          isDense: true,
                        ),
                      ),
                    ),
                    IconButton(
                      icon: const Icon(Icons.close_rounded, size: 20, color: AppColors.textTertiary),
                      onPressed: () => appState.closeCommandPalette(),
                      tooltip: "Esc",
                    ),
                  ],
                ),
              ),
              const Divider(height: 1, color: AppColors.border),

              // Filtered list
              ConstrainedBox(
                constraints: const BoxConstraints(maxHeight: 380),
                child: filtered.isEmpty
                    ? Padding(
                        padding: const EdgeInsets.all(40),
                        child: Center(
                          child: Text(
                            "No matching commands or actions found.",
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ),
                      )
                    : ListView.separated(
                        shrinkWrap: true,
                        padding: const EdgeInsets.symmetric(vertical: 8),
                        itemCount: filtered.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 2),
                        itemBuilder: (context, index) {
                          final cmd = filtered[index];
                          return _CommandTile(
                            command: cmd,
                            onSelect: () {
                              appState.closeCommandPalette();
                              if (cmd.screen != null) {
                                appState.navigateTo(cmd.screen!);
                              } else if (cmd.action != null) {
                                cmd.action!(appState);
                              }
                            },
                          );
                        },
                      ),
              ),

              // Footer
              const Divider(height: 1, color: AppColors.border),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        _ShortcutBadge(text: "↑↓"),
                        AppSpacing.h6,
                        Text(
                          "to navigate",
                          style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                        ),
                        AppSpacing.h16,
                        _ShortcutBadge(text: "↵"),
                        AppSpacing.h6,
                        Text(
                          "to select",
                          style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                        ),
                      ],
                    ),
                    Row(
                      children: [
                        _ShortcutBadge(text: "ESC"),
                        AppSpacing.h6,
                        Text(
                          "to close",
                          style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textTertiary),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ShortcutBadge extends StatelessWidget {
  final String text;

  const _ShortcutBadge({required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: AppColors.softSurface,
        borderRadius: AppSpacing.roundedSm,
        border: Border.all(color: AppColors.border),
      ),
      child: Text(
        text,
        style: GoogleFonts.jetBrainsMono(
          fontSize: 10.5,
          fontWeight: FontWeight.w600,
          color: AppColors.textSecondary,
        ),
      ),
    );
  }
}

class _CommandItem {
  final String title;
  final String subtitle;
  final String category;
  final IconData icon;
  final AppScreen? screen;
  final void Function(AppState)? action;

  _CommandItem({
    required this.title,
    required this.subtitle,
    required this.category,
    required this.icon,
    this.screen,
    this.action,
  });
}

class _CommandTile extends StatefulWidget {
  final _CommandItem command;
  final VoidCallback onSelect;

  const _CommandTile({required this.command, required this.onSelect});

  @override
  State<_CommandTile> createState() => _CommandTileState();
}

class _CommandTileState extends State<_CommandTile> {
  bool _isHovered = false;

  @override
  Widget build(BuildContext context) {
    final cmd = widget.command;

    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: GestureDetector(
        onTap: widget.onSelect,
        child: Container(
          margin: const EdgeInsets.symmetric(horizontal: 12),
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
          decoration: BoxDecoration(
            color: _isHovered ? AppColors.burgundyTint : Colors.transparent,
            borderRadius: AppSpacing.roundedMd,
          ),
          child: Row(
            children: [
              Container(
                width: 32,
                height: 32,
                decoration: BoxDecoration(
                  color: _isHovered ? AppColors.primaryBurgundy : AppColors.softSurface,
                  borderRadius: AppSpacing.roundedSm,
                ),
                child: Icon(
                  cmd.icon,
                  size: 16,
                  color: _isHovered ? AppColors.white : AppColors.primaryBurgundy,
                ),
              ),
              AppSpacing.h12,
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      cmd.title,
                      style: GoogleFonts.inter(
                        fontSize: 13.5,
                        fontWeight: FontWeight.w600,
                        color: _isHovered ? AppColors.primaryBurgundy : AppColors.textPrimary,
                      ),
                    ),
                    Text(
                      cmd.subtitle,
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.softSurface,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.border),
                ),
                child: Text(
                  cmd.category,
                  style: GoogleFonts.inter(
                    fontSize: 10.5,
                    fontWeight: FontWeight.w600,
                    color: AppColors.textTertiary,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
