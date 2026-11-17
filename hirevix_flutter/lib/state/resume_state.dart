import 'package:flutter/material.dart';
import '../data/models/resume_model.dart';

class ResumeState extends ChangeNotifier {
  final ResumeModel _resume = ResumeModel.mockDefault();
  bool _isAIEnhancing = false;
  String _activeSection = 'personal'; // personal, summary, experience, education, skills, projects

  ResumeModel get resume => _resume;
  bool get isAIEnhancing => _isAIEnhancing;
  String get activeSection => _activeSection;

  void setActiveSection(String section) {
    _activeSection = section;
    notifyListeners();
  }

  void updatePersonalInfo({
    String? fullName,
    String? targetRole,
    String? email,
    String? phone,
    String? location,
    String? linkedin,
    String? github,
  }) {
    if (fullName != null) _resume.fullName = fullName;
    if (targetRole != null) _resume.targetRole = targetRole;
    if (email != null) _resume.email = email;
    if (phone != null) _resume.phone = phone;
    if (location != null) _resume.location = location;
    if (linkedin != null) _resume.linkedin = linkedin;
    if (github != null) _resume.github = github;
    notifyListeners();
  }

  void updateSummary(String newSummary) {
    _resume.summary = newSummary;
    notifyListeners();
  }

  void updateTemplate(String templateId) {
    _resume.selectedTemplate = templateId;
    notifyListeners();
  }

  void updateAccentColor(String hex) {
    _resume.accentColorHex = hex;
    notifyListeners();
  }

  void addSkill(String skill) {
    if (skill.isNotEmpty && !_resume.skills.contains(skill)) {
      _resume.skills.add(skill);
      _resume.atsScore = (_resume.atsScore + 1).clamp(0, 100);
      notifyListeners();
    }
  }

  void removeSkill(String skill) {
    _resume.skills.remove(skill);
    notifyListeners();
  }

  Future<void> aiEnhanceBullet(int expIndex, int bulletIndex) async {
    _isAIEnhancing = true;
    notifyListeners();

    await Future.delayed(const Duration(milliseconds: 900));

    final oldBullet = _resume.experiences[expIndex].bullets[bulletIndex];
    if (!oldBullet.contains('optimized') && !oldBullet.contains('quantified')) {
      _resume.experiences[expIndex].bullets[bulletIndex] =
          "Architected high-throughput distributed pipeline handling 140M daily transactions with 99.99% reliability, reducing telemetry lag by 38%.";
      _resume.atsScore = (_resume.atsScore + 2).clamp(0, 100);
      _resume.contentScore = (_resume.contentScore + 2).clamp(0, 100);
    }

    _isAIEnhancing = false;
    notifyListeners();
  }
}
