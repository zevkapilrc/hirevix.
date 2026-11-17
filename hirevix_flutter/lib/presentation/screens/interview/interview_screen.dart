import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../widgets/buttons/app_buttons.dart';
import '../../widgets/inputs/app_inputs.dart';

class InterviewScreen extends StatefulWidget {
  const InterviewScreen({super.key});

  @override
  State<InterviewScreen> createState() => _InterviewScreenState();
}

class _InterviewScreenState extends State<InterviewScreen> {
  int _currentQuestionIndex = 0;
  final TextEditingController _answerController = TextEditingController();
  bool _isEvaluating = false;
  bool _hasEvaluated = true; // Show evaluation for demonstration

  final List<_InterviewQuestion> _questions = [
    _InterviewQuestion(
      category: "System Design",
      difficulty: "Advanced",
      prompt:
          "Design a multi-region distributed cache invalidation pipeline that sustains 100,000 writes/sec while preventing stale reads.",
      sampleAnswer:
          "To avoid thundering herd and stale reads across 4 geographic regions, I would decouple key invalidations through an asynchronous Kafka cluster with partitioned event topics. Region edge instances use lightweight consumer groups to evict local LRU entries within a 50ms bounded SLA...",
    ),
    _InterviewQuestion(
      category: "Behavioral & Leadership",
      difficulty: "Intermediate",
      prompt:
          "Tell me about a time you had a technical disagreement with a Staff Architect regarding database choices. How did you resolve it?",
      sampleAnswer:
          "During our microservices transition, our team debated PostgreSQL vs DynamoDB for our event-sourcing ledger. Rather than relying on opinion, I built a benchmark harness testing p99 write latencies under our projected 2x peak traffic...",
    ),
    _InterviewQuestion(
      category: "Concurrency & Algorithms",
      difficulty: "Advanced",
      prompt:
          "Explain how you would mitigate race conditions and deadlocks when coordinating distributed transactions across two microservices without two-phase commit (2PC).",
      sampleAnswer:
          "I would implement the Saga pattern with compensating transactions orchestrated via temporal workflow engines, maintaining idempotency keys on every step...",
    ),
  ];

  @override
  void initState() {
    super.initState();
    _answerController.text = _questions[0].sampleAnswer;
  }

  @override
  Widget build(BuildContext context) {
    final isDesktop = ResponsiveLayout.isDesktop(context);
    final currentQ = _questions[_currentQuestionIndex];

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
                "AI Mock Interview Simulator",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Practice high-stakes behavioral and systems architecture questions with instant rubric scoring across technical depth, structure, and communication.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Interview Workspace Container
              isDesktop
                  ? Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Left: Question & Response Box
                        Expanded(
                          flex: 6,
                          child: _buildQuestionResponsePanel(currentQ),
                        ),
                        AppSpacing.h24,
                        // Right: AI Rubric Evaluation Box
                        Expanded(
                          flex: 6,
                          child: _buildRubricResultsPanel(),
                        ),
                      ],
                    )
                  : Column(
                      children: [
                        _buildQuestionResponsePanel(currentQ),
                        AppSpacing.v24,
                        _buildRubricResultsPanel(),
                      ],
                    ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildQuestionResponsePanel(_InterviewQuestion currentQ) {
    return Container(
      padding: const EdgeInsets.all(28),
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
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.burgundyTint,
                  borderRadius: AppSpacing.roundedPill,
                ),
                child: Text(
                  "${currentQ.category.toUpperCase()} • ${currentQ.difficulty.toUpperCase()}",
                  style: GoogleFonts.inter(
                    fontSize: 10.5,
                    fontWeight: FontWeight.w700,
                    color: AppColors.primaryBurgundy,
                  ),
                ),
              ),
              Text(
                "Question ${_currentQuestionIndex + 1} of ${_questions.length}",
                style: GoogleFonts.inter(fontSize: 12, color: AppColors.textTertiary),
              ),
            ],
          ),
          AppSpacing.v16,

          // Prompt
          Text(
            currentQ.prompt,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 17,
              fontWeight: FontWeight.w700,
              height: 1.4,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v24,

          // Answer Editor
          Text(
            "YOUR RESPONSE (TYPED OR AUDIO TRANSCRIBED)",
            style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.8, color: AppColors.textTertiary),
          ),
          AppSpacing.v8,
          TextField(
            controller: _answerController,
            maxLines: 8,
            style: GoogleFonts.inter(fontSize: 13.5, height: 1.5, color: AppColors.textPrimary),
            decoration: const InputDecoration(
              hintText: "Articulate your architectural strategy using STAR framework...",
            ),
          ),
          AppSpacing.v20,

          // Actions
          Row(
            children: [
              AppButton.primary(
                text: _isEvaluating ? "Evaluating Rubric..." : "Submit for AI Evaluation",
                isLoading: _isEvaluating,
                icon: Icons.auto_awesome_rounded,
                onPressed: () {
                  setState(() => _isEvaluating = true);
                  Future.delayed(const Duration(milliseconds: 900), () {
                    if (mounted) {
                      setState(() {
                        _isEvaluating = false;
                        _hasEvaluated = true;
                      });
                    }
                  });
                },
              ),
              AppSpacing.h12,
              AppButton.secondary(
                text: "Next Question",
                trailingIcon: Icons.arrow_forward_rounded,
                onPressed: () {
                  setState(() {
                    _currentQuestionIndex = (_currentQuestionIndex + 1) % _questions.length;
                    _answerController.text = _questions[_currentQuestionIndex].sampleAnswer;
                  });
                },
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildRubricResultsPanel() {
    return Container(
      padding: const EdgeInsets.all(28),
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
              Text(
                "SENIOR INTERVIEW RUBRIC FEEDBACK",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: AppColors.primaryBurgundy,
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.successBg,
                  borderRadius: AppSpacing.roundedPill,
                  border: Border.all(color: AppColors.successBorder),
                ),
                child: Text(
                  "DECISION: STRONG HIRE (93%)",
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: AppColors.success,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v20,

          // Dimension scores
          _RubricRow(label: "Technical Depth & Correctness", score: 95),
          AppSpacing.v10,
          _RubricRow(label: "Structural Coherence (STAR / Framework)", score: 91),
          AppSpacing.v10,
          _RubricRow(label: "Trade-off & Edge Case Articulation", score: 88),
          AppSpacing.v10,
          _RubricRow(label: "Conciseness & Executive Presence", score: 92),
          AppSpacing.v24,

          // Detailed AI Feedback
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppColors.burgundyTint,
              borderRadius: AppSpacing.roundedMd,
              border: Border.all(color: AppColors.primaryBurgundy.withOpacity(0.3)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  "Interviewer Takeaways:",
                  style: GoogleFonts.inter(fontSize: 12.5, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy),
                ),
                AppSpacing.v4,
                Text(
                  "\"Candidate immediately identified the core bottleneck (cross-region network latency) and chose an asynchronous event log pattern rather than blocking 2PC. To push into Staff territory, mention fallback circuit-breakers for catastrophic Kafka partition lag.\"",
                  style: GoogleFonts.inter(fontSize: 12.5, height: 1.45, color: AppColors.textPrimary),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _InterviewQuestion {
  final String category;
  final String difficulty;
  final String prompt;
  final String sampleAnswer;

  _InterviewQuestion({
    required this.category,
    required this.difficulty,
    required this.prompt,
    required this.sampleAnswer,
  });
}

class _RubricRow extends StatelessWidget {
  final String label;
  final int score;

  const _RubricRow({required this.label, required this.score});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(label, style: GoogleFonts.inter(fontSize: 12.5, color: AppColors.textSecondary)),
            Text("$score%", style: GoogleFonts.jetBrainsMono(fontSize: 12.5, fontWeight: FontWeight.w700, color: AppColors.primaryBurgundy)),
          ],
        ),
        AppSpacing.v4,
        ClipRRect(
          borderRadius: AppSpacing.roundedPill,
          child: LinearProgressIndicator(
            value: score / 100,
            minHeight: 6,
            backgroundColor: AppColors.borderLight,
            valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primaryBurgundy),
          ),
        ),
      ],
    );
  }
}
