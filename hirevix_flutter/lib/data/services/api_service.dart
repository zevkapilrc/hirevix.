import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../models/job_model.dart';
import '../models/resume_model.dart';
import '../models/template_model.dart';
import '../models/notification_model.dart';

/// Centralized API Service for Hirevix
/// Connects to FastAPI backend (localhost:8000) with resilient offline fallbacks.
class ApiService {
  static const String baseUrl = 'http://127.0.0.1:8000/api';
  static const Duration timeout = Duration(seconds: 4);

  // ── 1. Jobs ──
  Future<List<JobModel>> fetchJobs({String? query, bool? isRemote}) async {
    try {
      final uri = Uri.parse('$baseUrl/jobs').replace(queryParameters: {
        if (query != null && query.isNotEmpty) 'q': query,
        if (isRemote == true) 'remote': 'true',
      });
      final res = await http.get(uri).timeout(timeout);
      if (res.statusCode == 200) {
        final data = jsonDecode(res.body);
        if (data is List) {
          return data.map((j) => _parseJob(j)).toList();
        }
      }
    } catch (e) {
      debugPrint('ApiService.fetchJobs fallback to mock data: $e');
    }
    // Return high-fidelity mock jobs
    var list = JobModel.mockJobs();
    if (query != null && query.isNotEmpty) {
      list = list.where((j) =>
          j.title.toLowerCase().contains(query.toLowerCase()) ||
          j.company.toLowerCase().contains(query.toLowerCase()) ||
          j.skills.any((s) => s.toLowerCase().contains(query.toLowerCase()))).toList();
    }
    if (isRemote == true) {
      list = list.where((j) => j.isRemote).toList();
    }
    return list;
  }

  JobModel _parseJob(dynamic json) {
    return JobModel(
      id: json['id']?.toString() ?? 'job-${DateTime.now().millisecondsSinceEpoch}',
      title: json['title'] ?? 'Software Engineer',
      company: json['company'] ?? 'Tech Enterprise',
      location: json['location'] ?? 'Remote',
      salary: json['salary'] ?? '\$140,000 — \$180,000',
      matchScore: (json['match_score'] as num?)?.toInt() ?? 88,
      type: json['job_type'] ?? 'Full-time',
      isRemote: json['is_remote'] ?? true,
      skills: (json['skills'] as List?)?.map((s) => s.toString()).toList() ?? ['React', 'Python'],
      description: json['description'] ?? 'Join our engineering organization to build world-class products.',
      requirements: (json['requirements'] as List?)?.map((r) => r.toString()).toList() ?? [
        '3+ years relevant engineering experience',
        'Strong problem-solving and collaboration skills',
      ],
      postedTime: json['posted_at'] ?? '1 day ago',
    );
  }

  // ── 2. Resume ATS Analysis ──
  Future<Map<String, dynamic>> analyzeResumeText(String resumeText) async {
    try {
      final uri = Uri.parse('$baseUrl/career-intelligence/analyze');
      final res = await http.post(
        uri,
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'text': resumeText}),
      ).timeout(timeout);
      if (res.statusCode == 200) {
        return jsonDecode(res.body);
      }
    } catch (e) {
      debugPrint('ApiService.analyzeResumeText fallback: $e');
    }
    return {
      'atsScore': 87,
      'contentScore': 91,
      'skillsScore': 84,
      'experienceScore': 88,
      'formattingScore': 94,
      'keywordMatch': 89,
      'roleMatch': 'Senior Full-Stack & Cloud Architect (94%)',
      'strengths': [
        'Quantified revenue impact and cost reductions clearly stated',
        'Comprehensive cloud & distributed systems stack alignment',
        'Standard ATS-compliant section header hierarchy',
      ],
      'improvements': [
        'Expand on machine learning inference latency numbers in project section',
        'Add certifications to top summary paragraph for recruiter quick-scan',
        'Explicitly mention Kubernetes orchestration in leading bullet',
      ],
    };
  }

  // ── 3. AI Copilot Chat ──
  Future<String> askCopilot(String prompt) async {
    try {
      final uri = Uri.parse('$baseUrl/chatbot/ask');
      final res = await http.post(
        uri,
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'message': prompt}),
      ).timeout(timeout);
      if (res.statusCode == 200) {
        final data = jsonDecode(res.body);
        return data['response'] ?? data['reply'] ?? 'Here are my recommendations for your profile.';
      }
    } catch (e) {
      debugPrint('ApiService.askCopilot fallback: $e');
    }
    // Intelligent heuristic response
    final lower = prompt.toLowerCase();
    if (lower.contains('resume') || lower.contains('bullet')) {
      return "Here is an ATS-optimized rewrite with quantified impact:\n\n• 'Architected event-driven microservices with Kafka and Go, decreasing end-to-end telemetry latency by 38% while processing 140M daily requests with 99.99% availability.'";
    } else if (lower.contains('job') || lower.contains('salary')) {
      return "Based on your 6+ years of experience across Flutter, Go, and AWS, the median market compensation for Staff/Lead roles in your cohort ranges between \$185,000 and \$235,000 base salary plus equity.";
    } else if (lower.contains('skill') || lower.contains('gap')) {
      return "To reach the Principal Architect benchmark, prioritize deepening hands-on experience in: 1) Distributed consensus (Raft/Paxos), 2) High-throughput gRPC streaming, and 3) LLM speculative decoding inference infrastructure.";
    } else {
      return "Hirevix Intelligence Copilot is ready. I can tailor your resume for a specific job, simulate a mock technical interview, or map your trajectory toward Senior/Staff Engineering milestones.";
    }
  }

  // ── 4. Notifications ──
  Future<List<NotificationItem>> fetchNotifications() async {
    return NotificationItem.mockNotifications();
  }

  // ── 5. Templates ──
  Future<List<TemplateModel>> fetchTemplates() async {
    return TemplateModel.mockTemplates();
  }
}
