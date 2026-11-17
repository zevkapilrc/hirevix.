import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';

import 'core/theme/app_colors.dart';
import 'core/theme/app_theme.dart';
import 'state/app_state.dart';
import 'state/resume_state.dart';
import 'state/jobs_state.dart';

import 'presentation/widgets/navigation/global_navbar.dart';
import 'presentation/widgets/navigation/global_footer.dart';
import 'presentation/widgets/navigation/mobile_nav_drawer.dart';
import 'presentation/widgets/notifications/notification_panel.dart';
import 'presentation/widgets/profile/profile_menu.dart';
import 'presentation/widgets/command_palette/command_palette_modal.dart';
import 'presentation/widgets/ai_copilot/ai_copilot_drawer.dart';

import 'presentation/screens/landing/landing_screen.dart';
import 'presentation/screens/resume_builder/resume_builder_screen.dart';
import 'presentation/screens/resume_analyzer/resume_analyzer_screen.dart';
import 'presentation/screens/templates/templates_screen.dart';
import 'presentation/screens/jobs/jobs_screen.dart';
import 'presentation/screens/career_path/career_path_screen.dart';
import 'presentation/screens/skill_gap/skill_gap_screen.dart';
import 'presentation/screens/interview/interview_screen.dart';
import 'presentation/screens/learning/learning_screen.dart';
import 'presentation/screens/organizations/organizations_screen.dart';
import 'presentation/screens/pricing/pricing_screen.dart';
import 'presentation/screens/about/about_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const HirevixApp());
}

class HirevixApp extends StatelessWidget {
  const HirevixApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppState()),
        ChangeNotifierProvider(create: (_) => ResumeState()),
        ChangeNotifierProvider(create: (_) => JobsState()),
      ],
      child: MaterialApp(
        title: 'Hirevix — AI Career Intelligence & Workforce Platform',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        home: const HirevixShell(),
      ),
    );
  }
}

class HirevixShell extends StatefulWidget {
  const HirevixShell({super.key});

  @override
  State<HirevixShell> createState() => _HirevixShellState();
}

class _HirevixShellState extends State<HirevixShell> {
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    // Global Keyboard Shortcut: ⌘K or Ctrl+K triggers Command Palette
    return CallbackShortcuts(
      bindings: {
        const SingleActivator(LogicalKeyboardKey.keyK, control: true): () {
          appState.toggleCommandPalette();
        },
        const SingleActivator(LogicalKeyboardKey.keyK, meta: true): () {
          appState.toggleCommandPalette();
        },
        const SingleActivator(LogicalKeyboardKey.escape): () {
          if (appState.isCommandPaletteOpen) appState.closeCommandPalette();
          if (appState.isNotificationsOpen) appState.closeNotifications();
          if (appState.isProfileMenuOpen) appState.closeProfileMenu();
          if (appState.isAiCopilotOpen) appState.closeAiCopilot();
        },
      },
      child: Focus(
        autofocus: true,
        child: Scaffold(
          key: _scaffoldKey,
          backgroundColor: AppColors.warmWhite,
          endDrawer: const MobileNavDrawer(),
          body: Stack(
            children: [
              // Main Layout Column
              Column(
                children: [
                  // Global Sticky White Navbar
                  GlobalNavbar(
                    onOpenMobileMenu: () {
                      _scaffoldKey.currentState?.openEndDrawer();
                    },
                  ),

                  // Active Screen Router
                  Expanded(
                    child: _buildActiveScreen(appState.currentScreen),
                  ),
                ],
              ),

              // Overlays

              // 1. Notification Dropdown Popover
              if (appState.isNotificationsOpen)
                Positioned(
                  top: 72,
                  right: 90,
                  child: Stack(
                    children: [
                      Positioned.fill(
                        child: GestureDetector(
                          behavior: HitTestBehavior.translucent,
                          onTap: () => appState.closeNotifications(),
                        ),
                      ),
                      const NotificationPanel(),
                    ],
                  ),
                ),

              // 2. Profile Dropdown Popover
              if (appState.isProfileMenuOpen)
                Positioned(
                  top: 72,
                  right: 32,
                  child: Stack(
                    children: [
                      Positioned.fill(
                        child: GestureDetector(
                          behavior: HitTestBehavior.translucent,
                          onTap: () => appState.closeProfileMenu(),
                        ),
                      ),
                      const ProfileMenu(),
                    ],
                  ),
                ),

              // 3. AI Copilot Drawer (Slides in from Right)
              if (appState.isAiCopilotOpen)
                Positioned(
                  top: 0,
                  right: 0,
                  bottom: 0,
                  child: AICopilotDrawer(
                    onClose: () => appState.closeAiCopilot(),
                  ),
                ),

              // 4. Command Palette Modal (Spotlight Centered with Backdrop)
              if (appState.isCommandPaletteOpen)
                Positioned.fill(
                  child: GestureDetector(
                    onTap: () => appState.closeCommandPalette(),
                    behavior: HitTestBehavior.opaque,
                    child: const CommandPaletteModal(),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildActiveScreen(AppScreen screen) {
    switch (screen) {
      case AppScreen.home:
        return const LandingScreen();
      case AppScreen.resumeBuilder:
        return const ResumeBuilderScreen();
      case AppScreen.resumeAnalyzer:
        return const ResumeAnalyzerScreen();
      case AppScreen.templates:
        return const TemplatesScreen();
      case AppScreen.jobs:
        return const JobsScreen();
      case AppScreen.careerPath:
        return const CareerPathScreen();
      case AppScreen.skillGap:
        return const SkillGapScreen();
      case AppScreen.interview:
        return const InterviewScreen();
      case AppScreen.learning:
        return const LearningScreen();
      case AppScreen.organizations:
        return const OrganizationsScreen();
      case AppScreen.pricing:
        return const PricingScreen();
      case AppScreen.about:
        return const AboutScreen();
    }
  }
}
