import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../data/services/api_service.dart';

class AICopilotDrawer extends StatefulWidget {
  final VoidCallback onClose;

  const AICopilotDrawer({super.key, required this.onClose});

  @override
  State<AICopilotDrawer> createState() => _AICopilotDrawerState();
}

class _AICopilotDrawerState extends State<AICopilotDrawer> {
  final ApiService _apiService = ApiService();
  final TextEditingController _inputController = TextEditingController();
  final ScrollController _scrollController = ScrollController();

  final List<_ChatMessage> _messages = [
    _ChatMessage(
      text:
          "Welcome to Hirevix Career Intelligence. I am your integrated AI Copilot. How can I assist your career progression today?",
      isAi: true,
      time: "Just now",
    ),
  ];
  bool _isTyping = false;

  final List<String> _quickPrompts = [
    "✨ Optimize my resume bullets with metrics",
    "🎯 What are my skill gaps for Staff Architect?",
    "💼 Compare median salaries for Lead AI Engineer",
    "🎙️ Ask me a mock behavioral interview question",
  ];

  Future<void> _sendMessage(String text) async {
    if (text.trim().isEmpty) return;

    final userMsg = text.trim();
    _inputController.clear();

    setState(() {
      _messages.add(_ChatMessage(text: userMsg, isAi: false, time: "Just now"));
      _isTyping = true;
    });

    _scrollToBottom();

    final response = await _apiService.askCopilot(userMsg);

    if (mounted) {
      setState(() {
        _isTyping = false;
        _messages.add(_ChatMessage(text: response, isAi: true, time: "Just now"));
      });
      _scrollToBottom();
    }
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 250),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 420,
      height: double.infinity,
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border(left: BorderSide(color: AppColors.border)),
        boxShadow: AppShadows.dropdown,
      ),
      child: Column(
        children: [
          // Header
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            decoration: const BoxDecoration(
              color: AppColors.white,
              border: Border(bottom: BorderSide(color: AppColors.border)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    Container(
                      width: 32,
                      height: 32,
                      decoration: const BoxDecoration(
                        gradient: AppColors.aiBadgeGradient,
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(Icons.auto_awesome_rounded, size: 16, color: AppColors.white),
                    ),
                    AppSpacing.h10,
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "Hirevix Copilot",
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                            color: AppColors.textPrimary,
                          ),
                        ),
                        Row(
                          children: [
                            Container(
                              width: 6,
                              height: 6,
                              decoration: const BoxDecoration(
                                color: AppColors.success,
                                shape: BoxShape.circle,
                              ),
                            ),
                            AppSpacing.h4,
                            Text(
                              "FastAPI + Gemini Active",
                              style: GoogleFonts.inter(
                                fontSize: 11,
                                color: AppColors.textSecondary,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
                IconButton(
                  icon: const Icon(Icons.close_rounded, size: 20, color: AppColors.textSecondary),
                  onPressed: widget.onClose,
                  tooltip: "Close Copilot",
                ),
              ],
            ),
          ),

          // Messages List
          Expanded(
            child: ListView(
              controller: _scrollController,
              padding: const EdgeInsets.all(16),
              children: [
                ..._messages.map((m) => _ChatMessageBubble(message: m)),
                if (_isTyping) ...[
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    child: Row(
                      children: [
                        Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            gradient: AppColors.aiBadgeGradient,
                            shape: BoxShape.circle,
                          ),
                          child: const Icon(Icons.auto_awesome_rounded, size: 12, color: AppColors.white),
                        ),
                        AppSpacing.h8,
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                          decoration: BoxDecoration(
                            color: AppColors.softSurface,
                            borderRadius: AppSpacing.roundedMd,
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(
                                "Analyzing career graph...",
                                style: GoogleFonts.inter(
                                  fontSize: 12,
                                  color: AppColors.textSecondary,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
          ),

          // Quick Prompts
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            decoration: const BoxDecoration(
              color: AppColors.warmWhite,
              border: Border(top: BorderSide(color: AppColors.borderLight)),
            ),
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: _quickPrompts.map((p) {
                  return Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ActionChip(
                      label: Text(
                        p,
                        style: GoogleFonts.inter(fontSize: 11.5, color: AppColors.textPrimary),
                      ),
                      backgroundColor: AppColors.white,
                      side: const BorderSide(color: AppColors.border),
                      shape: RoundedRectangleBorder(borderRadius: AppSpacing.roundedPill),
                      onPressed: () => _sendMessage(p.replaceFirst(RegExp(r'^[^\w\s]+\s*'), '')),
                    ),
                  );
                }).toList(),
              ),
            ),
          ),

          // Input Bar
          Container(
            padding: const EdgeInsets.all(16),
            decoration: const BoxDecoration(
              color: AppColors.white,
              border: Border(top: BorderSide(color: AppColors.border)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _inputController,
                    onSubmitted: (val) => _sendMessage(val),
                    style: GoogleFonts.inter(fontSize: 13.5, color: AppColors.textPrimary),
                    decoration: InputDecoration(
                      hintText: "Ask about resumes, skill gaps, or jobs...",
                      hintStyle: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary),
                      border: OutlineInputBorder(
                        borderRadius: AppSpacing.roundedMd,
                        borderSide: const BorderSide(color: AppColors.border),
                      ),
                      enabledBorder: OutlineInputBorder(
                        borderRadius: AppSpacing.roundedMd,
                        borderSide: const BorderSide(color: AppColors.border),
                      ),
                      focusedBorder: OutlineInputBorder(
                        borderRadius: AppSpacing.roundedMd,
                        borderSide: const BorderSide(color: AppColors.primaryBurgundy),
                      ),
                      contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                    ),
                  ),
                ),
                AppSpacing.h8,
                Container(
                  decoration: const BoxDecoration(
                    color: AppColors.primaryBurgundy,
                    borderRadius: AppSpacing.roundedMd,
                  ),
                  child: IconButton(
                    icon: const Icon(Icons.arrow_upward_rounded, color: AppColors.white, size: 20),
                    onPressed: () => _sendMessage(_inputController.text),
                    tooltip: "Send message",
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ChatMessage {
  final String text;
  final bool isAi;
  final String time;

  _ChatMessage({required this.text, required this.isAi, required this.time});
}

class _ChatMessageBubble extends StatelessWidget {
  final _ChatMessage message;

  const _ChatMessageBubble({required this.message});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: message.isAi ? MainAxisAlignment.start : MainAxisAlignment.end,
        children: [
          if (message.isAi) ...[
            Container(
              width: 26,
              height: 26,
              decoration: const BoxDecoration(
                gradient: AppColors.aiBadgeGradient,
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.auto_awesome_rounded, size: 13, color: AppColors.white),
            ),
            AppSpacing.h8,
          ],
          Flexible(
            child: Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: message.isAi ? AppColors.softSurface : AppColors.primaryBurgundy,
                borderRadius: BorderRadius.only(
                  topLeft: const Radius.circular(12),
                  topRight: const Radius.circular(12),
                  bottomLeft: Radius.circular(message.isAi ? 2 : 12),
                  bottomRight: Radius.circular(message.isAi ? 12 : 2),
                ),
                border: message.isAi ? Border.all(color: AppColors.border) : null,
              ),
              child: Text(
                message.text,
                style: GoogleFonts.inter(
                  fontSize: 13,
                  height: 1.5,
                  color: message.isAi ? AppColors.textPrimary : AppColors.textInverse,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
