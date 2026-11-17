import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/app_shadows.dart';
import '../../../core/theme/app_spacing.dart';
import '../../../core/theme/app_typography.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../../../state/app_state.dart';
import '../../widgets/buttons/app_buttons.dart';

class ResumeAnalyzerScreen extends StatefulWidget {
  const ResumeAnalyzerScreen({super.key});

  @override
  State<ResumeAnalyzerScreen> createState() => _ResumeAnalyzerScreenState();
}

class _ResumeAnalyzerScreenState extends State<ResumeAnalyzerScreen> {
  bool _isAnalyzing = false;
  bool _hasAnalyzed = true; // Show results immediately for instant satisfaction

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);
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
                "Resume Diagnostic & ATS Lab",
                style: AppTypography.headingXl,
              ),
              AppSpacing.v6,
              Text(
                "Evaluate your resume against enterprise applicant tracking parsers (Greenhouse, Workday, Lever) and job description keywords.",
                style: AppTypography.bodyM,
              ),
              AppSpacing.v32,

              // Upload Dropzone
              _buildUploadZone(),
              AppSpacing.v32,

              if (_hasAnalyzed) ...[
                // ATS Diagnostic Scorecard
                _buildScorecard(isDesktop),
                AppSpacing.v32,

                // Original vs Optimized Comparison
                _buildOriginalVsOptimized(isDesktop, appState),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildUploadZone() {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: AppSpacing.roundedXl,
        border: Border.all(color: AppColors.border, width: 1.5),
        boxShadow: AppShadows.subtle,
      ),
      child: Column(
        children: [
          Container(
            width: 54,
            height: 54,
            decoration: BoxDecoration(
              color: AppColors.burgundyTint,
              borderRadius: AppSpacing.roundedLg,
            ),
            child: const Icon(Icons.cloud_upload_outlined, size: 28, color: AppColors.primaryBurgundy),
          ),
          AppSpacing.v16,
          Text(
            "Drag & Drop your resume or click to browse",
            style: GoogleFonts.plusJakartaSans(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
          AppSpacing.v6,
          Text(
            "Supports PDF, DOCX, and TXT files up to 10MB",
            style: GoogleFonts.inter(fontSize: 13, color: AppColors.textTertiary),
          ),
          AppSpacing.v20,
          AppButton.secondary(
            text: _isAnalyzing ? "Analyzing Parsers..." : "Upload & Analyze",
            isLoading: _isAnalyzing,
            icon: Icons.upload_file_rounded,
            onPressed: () {
              setState(() => _isAnalyzing = true);
              Future.delayed(const Duration(milliseconds: 900), () {
                if (mounted) {
                  setState(() {
                    _isAnalyzing = false;
                    _hasAnalyzed = true;
                  });
                }
              });
            },
          ),
        ],
      ),
    );
  }

  Widget _buildScorecard(bool isDesktop) {
    return Container(
      padding: const EdgeInsets.all(32),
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
                "COMPREHENSIVE ATS DIAGNOSTIC RESULTS",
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
                  "ROLE MATCH: 94% AFFINITY",
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: AppColors.success,
                  ),
                ),
              ),
            ],
          ),
          AppSpacing.v24,

          // 5 Dimension Metric Cards
          Wrap(
            spacing: 16,
            runSpacing: 16,
            children: const [
              _MetricCard(title: "Overall ATS", score: 87, status: "Tier 1 Pass"),
              _MetricCard(title: "Content & Metrics", score: 91, status: "Excellent"),
              _MetricCard(title: "Keywords Density", score: 84, status: "Strong"),
              _MetricCard(title: "Experience Depth", score: 88, status: "Optimal"),
              _MetricCard(title: "Format Compliance", score: 96, status: "Perfect"),
            ],
          ),
          AppSpacing.v24,
          const Divider(height: 1, color: AppColors.borderLight),
          AppSpacing.v20,

          // AI Strengths and Improvements
          isDesktop
              ? Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(child: _buildStrengthsList()),
                    AppSpacing.h32,
                    Expanded(child: _buildImprovementsList()),
                  ],
                )
              : Column(
                  children: [
                    _buildStrengthsList(),
                    AppSpacing.v24,
                    _buildImprovementsList(),
                  ],
                ),
        ],
      ),
    );
  }

  Widget _buildStrengthsList() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            const Icon(Icons.check_circle_rounded, size: 18, color: AppColors.success),
            AppSpacing.h8,
            Text(
              "Verified Strengths (Found in Document)",
              style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700, color: AppColors.textPrimary),
            ),
          ],
        ),
        AppSpacing.v12,
        _BulletEvidence(text: "Clear dollar-scale ROI (\$180K cost savings) and volume scaling (140M daily events)."),
        _BulletEvidence(text: "Zero two-column tables or header traps that trigger parser drop-offs."),
        _BulletEvidence(text: "High alignment with cloud architect benchmarks (Kafka, Go, AWS, Docker)."),
      ],
    );
  }

  Widget _buildImprovementsList() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            const Icon(Icons.warning_amber_rounded, size: 18, color: AppColors.warning),
            AppSpacing.h8,
            Text(
              "Critical Improvement Areas",
              style: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700, color: AppColors.textPrimary),
            ),
          ],
        ),
        AppSpacing.v12,
        _BulletEvidence(text: "Kubernetes orchestration not explicitly stated in leading job description bullet."),
        _BulletEvidence(text: "PulseFlow AI inference throughput lacks comparative baseline (e.g. 'vs vLLM')."),
        _BulletEvidence(text: "AWS Architect certification should be mirrored into the summary headline."),
      ],
    );
  }

  Widget _buildOriginalVsOptimized(bool isDesktop, AppState appState) {
    return Container(
      padding: const EdgeInsets.all(32),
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
                "ORIGINAL RESUME VS OPTIMIZED COMPARISON",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: AppColors.primaryBurgundy,
                ),
              ),
              AppButton.primary(
                text: "Apply All Recommendations in Builder",
                size: AppButtonSize.sm,
                icon: Icons.auto_awesome_rounded,
                onPressed: () => appState.navigateTo(AppScreen.resumeBuilder),
              ),
            ],
          ),
          AppSpacing.v24,
          isDesktop
              ? Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(child: _buildComparisonCard(isOriginal: true)),
                    AppSpacing.h24,
                    Expanded(child: _buildComparisonCard(isOriginal: false)),
                  ],
                )
              : Column(
                  children: [
                    _buildComparisonCard(isOriginal: true),
                    AppSpacing.v20,
                    _buildComparisonCard(isOriginal: false),
                  ],
                ),
        ],
      ),
    );
  }

  Widget _buildComparisonCard({required bool isOriginal}) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isOriginal ? AppColors.softSurface : AppColors.burgundyTint.withOpacity(0.5),
        borderRadius: AppSpacing.roundedLg,
        border: Border.all(
          color: isOriginal ? AppColors.border : AppColors.primaryBurgundy.withOpacity(0.4),
          width: isOriginal ? 1 : 1.5,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                isOriginal ? "ORIGINAL INPUT" : "HIREVIX OPTIMIZED",
                style: GoogleFonts.inter(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  color: isOriginal ? AppColors.textTertiary : AppColors.primaryBurgundy,
                ),
              ),
              Text(
                isOriginal ? "Score: 71%" : "Score: 94%",
                style: GoogleFonts.inter(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: isOriginal ? AppColors.textSecondary : AppColors.primaryBurgundy,
                ),
              ),
            ],
          ),
          AppSpacing.v12,
          Text(
            isOriginal
                ? "• Worked on real-time event pipeline with Kafka.\n• Cut down infrastructure costs by moving to serverless.\n• Helped lead engineering team in code reviews."
                : "• Architected real-time event streaming pipeline processing 140M daily events with 99.99% uptime utilizing Kafka and Go microservices.\n• Reduced AWS infrastructure spend by 27% (\$180K/year) through serverless batch migration.\n• Mentored team of 11 engineers across frontend architecture and infrastructure design reviews.",
            style: GoogleFonts.inter(
              fontSize: 13,
              height: 1.55,
              color: AppColors.textPrimary,
            ),
          ),
        ],
      ),
    );
  }
}

class _MetricCard extends StatelessWidget {
  final String title;
  final int score;
  final String status;

  const _MetricCard({required this.title, required this.score, required this.status});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 170,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.warmWhite,
        borderRadius: AppSpacing.roundedMd,
        border: Border.all(color: AppColors.borderLight),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: GoogleFonts.inter(fontSize: 12, color: AppColors.textSecondary)),
          AppSpacing.v8,
          Text(
            "$score%",
            style: GoogleFonts.plusJakartaSans(fontSize: 24, fontWeight: FontWeight.w800, color: AppColors.primaryBurgundy),
          ),
          AppSpacing.v4,
          Text(status, style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.w600, color: AppColors.success)),
        ],
      ),
    );
  }
}

class _BulletEvidence extends StatelessWidget {
  final String text;

  const _BulletEvidence({required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text("• ", style: TextStyle(color: AppColors.textTertiary)),
          Expanded(
            child: Text(
              text,
              style: GoogleFonts.inter(fontSize: 12.5, height: 1.45, color: AppColors.textSecondary),
            ),
          ),
        ],
      ),
    );
  }
}
