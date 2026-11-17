import 'package:flutter/material.dart';
import '../data/models/job_model.dart';
import '../data/services/api_service.dart';

class JobsState extends ChangeNotifier {
  final ApiService _apiService = ApiService();

  List<JobModel> _jobs = [];
  bool _isLoading = false;
  String _searchQuery = '';
  bool _isRemoteOnly = false;
  JobModel? _selectedJob;

  JobsState() {
    loadJobs();
  }

  List<JobModel> get jobs => _jobs;
  bool get isLoading => _isLoading;
  String get searchQuery => _searchQuery;
  bool get isRemoteOnly => _isRemoteOnly;
  JobModel? get selectedJob => _selectedJob;

  Future<void> loadJobs() async {
    _isLoading = true;
    notifyListeners();

    _jobs = await _apiService.fetchJobs(
      query: _searchQuery,
      isRemote: _isRemoteOnly ? true : null,
    );
    if (_jobs.isNotEmpty && _selectedJob == null) {
      _selectedJob = _jobs.first;
    }
    _isLoading = false;
    notifyListeners();
  }

  void setSearchQuery(String query) {
    _searchQuery = query;
    loadJobs();
  }

  void toggleRemoteOnly() {
    _isRemoteOnly = !_isRemoteOnly;
    loadJobs();
  }

  void selectJob(JobModel job) {
    _selectedJob = job;
    notifyListeners();
  }

  void toggleSaveJob(String jobId) {
    final index = _jobs.indexWhere((j) => j.id == jobId);
    if (index != -1) {
      _jobs[index].isSaved = !_jobs[index].isSaved;
      notifyListeners();
    }
  }
}
