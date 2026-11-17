import 'package:flutter/material.dart';
import '../data/models/notification_model.dart';
import '../data/services/api_service.dart';

enum AppScreen {
  home,
  resumeBuilder,
  resumeAnalyzer,
  templates,
  jobs,
  careerPath,
  skillGap,
  interview,
  learning,
  organizations,
  pricing,
  about,
}

/// Global Application State
class AppState extends ChangeNotifier {
  final ApiService _apiService = ApiService();

  AppScreen _currentScreen = AppScreen.home;
  bool _isCommandPaletteOpen = false;
  bool _isAiCopilotOpen = false;
  bool _isNotificationsOpen = false;
  bool _isProfileMenuOpen = false;

  List<NotificationItem> _notifications = [];
  bool _isLoadingNotifications = false;

  // Current User
  final String _userName = "Alexander Vance";
  final String _userEmail = "alexander.vance@workforce.dev";
  final String _userPlan = "PRO";

  AppState() {
    loadNotifications();
  }

  AppScreen get currentScreen => _currentScreen;
  bool get isCommandPaletteOpen => _isCommandPaletteOpen;
  bool get isAiCopilotOpen => _isAiCopilotOpen;
  bool get isNotificationsOpen => _isNotificationsOpen;
  bool get isProfileMenuOpen => _isProfileMenuOpen;
  List<NotificationItem> get notifications => _notifications;
  bool get isLoadingNotifications => _isLoadingNotifications;
  int get unreadNotificationsCount => _notifications.where((n) => !n.isRead).length;

  String get userName => _userName;
  String get userEmail => _userEmail;
  String get userPlan => _userPlan;

  void navigateTo(AppScreen screen) {
    if (_currentScreen != screen) {
      _currentScreen = screen;
      _closeAllOverlays();
      notifyListeners();
    }
  }

  void toggleCommandPalette() {
    _isCommandPaletteOpen = !_isCommandPaletteOpen;
    if (_isCommandPaletteOpen) {
      _isNotificationsOpen = false;
      _isProfileMenuOpen = false;
    }
    notifyListeners();
  }

  void closeCommandPalette() {
    if (_isCommandPaletteOpen) {
      _isCommandPaletteOpen = false;
      notifyListeners();
    }
  }

  void toggleAiCopilot() {
    _isAiCopilotOpen = !_isAiCopilotOpen;
    notifyListeners();
  }

  void closeAiCopilot() {
    if (_isAiCopilotOpen) {
      _isAiCopilotOpen = false;
      notifyListeners();
    }
  }

  void toggleNotifications() {
    _isNotificationsOpen = !_isNotificationsOpen;
    if (_isNotificationsOpen) {
      _isProfileMenuOpen = false;
    }
    notifyListeners();
  }

  void closeNotifications() {
    if (_isNotificationsOpen) {
      _isNotificationsOpen = false;
      notifyListeners();
    }
  }

  void toggleProfileMenu() {
    _isProfileMenuOpen = !_isProfileMenuOpen;
    if (_isProfileMenuOpen) {
      _isNotificationsOpen = false;
    }
    notifyListeners();
  }

  void closeProfileMenu() {
    if (_isProfileMenuOpen) {
      _isProfileMenuOpen = false;
      notifyListeners();
    }
  }

  void _closeAllOverlays() {
    _isCommandPaletteOpen = false;
    _isNotificationsOpen = false;
    _isProfileMenuOpen = false;
  }

  Future<void> loadNotifications() async {
    _isLoadingNotifications = true;
    notifyListeners();
    _notifications = await _apiService.fetchNotifications();
    _isLoadingNotifications = false;
    notifyListeners();
  }

  void markAllNotificationsAsRead() {
    for (var n in _notifications) {
      n.isRead = true;
    }
    notifyListeners();
  }
}
