import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:hirevix_app/main.dart';
import 'package:hirevix_app/state/app_state.dart';
import 'package:provider/provider.dart';

void main() {
  testWidgets('Hirevix full screen navigation & state smoke test', (WidgetTester tester) async {
    // Set desktop screen size for testing desktop navigation
    tester.view.physicalSize = const Size(1440, 900);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);

    await tester.pumpWidget(const HirevixApp());
    await tester.pumpAndSettle();

    // Verify Brand Logo & Primary Hero Headline
    expect(find.text('HIREVIX'), findsAtLeastNWidgets(1));
    expect(find.textContaining('capable of'), findsAtLeastNWidgets(1));

    // Get access to AppState
    final BuildContext context = tester.element(find.byType(MaterialApp));
    final appState = Provider.of<AppState>(context, listen: false);

    // 1. Test Navigation to Resume Builder
    appState.navigateTo(AppScreen.resumeBuilder);
    await tester.pumpAndSettle();
    expect(find.text('LIVE RESUME DOCUMENT'), findsOneWidget);
    expect(find.text('Aravind Varma'), findsAtLeastNWidgets(1));

    // 2. Test Navigation to Resume Analyzer
    appState.navigateTo(AppScreen.resumeAnalyzer);
    await tester.pumpAndSettle();
    expect(find.text('Upload Your Resume for AI Diagnostic'), findsOneWidget);
    expect(find.text('ATS PARSEABILITY'), findsOneWidget);

    // 3. Test Navigation to Templates
    appState.navigateTo(AppScreen.templates);
    await tester.pumpAndSettle();
    expect(find.text('Template Marketplace'), findsOneWidget);

    // 4. Test Navigation to Jobs
    appState.navigateTo(AppScreen.jobs);
    await tester.pumpAndSettle();
    expect(find.text('Live Requisitions'), findsOneWidget);
    expect(find.text('Tailor Resume with AI'), findsAtLeastNWidgets(1));

    // 5. Test Navigation to Career Path
    appState.navigateTo(AppScreen.careerPath);
    await tester.pumpAndSettle();
    expect(find.text('Interactive Career Trajectory'), findsOneWidget);

    // 6. Test Navigation to Skill Gap
    appState.navigateTo(AppScreen.skillGap);
    await tester.pumpAndSettle();
    expect(find.text('Competency Diagnostic'), findsOneWidget);

    // 7. Test Navigation to Interview
    appState.navigateTo(AppScreen.interview);
    await tester.pumpAndSettle();
    expect(find.text('AI Mock Interview Arena'), findsOneWidget);

    // 8. Test Navigation to Learning
    appState.navigateTo(AppScreen.learning);
    await tester.pumpAndSettle();
    expect(find.text('Targeted Career Curriculum'), findsOneWidget);

    // 9. Test Navigation to Organizations
    appState.navigateTo(AppScreen.organizations);
    await tester.pumpAndSettle();
    expect(find.text('Workforce Intelligence & Campus Infrastructure'), findsOneWidget);

    // 10. Test Navigation to Pricing
    appState.navigateTo(AppScreen.pricing);
    await tester.pumpAndSettle();
    expect(find.text('Transparent, Value-Driven Investment'), findsOneWidget);

    // 11. Test Navigation to About
    appState.navigateTo(AppScreen.about);
    await tester.pumpAndSettle();
    expect(find.text('Reinventing Career Advancement with AI'), findsOneWidget);

    // 12. Test Overlays: Command Palette
    appState.toggleCommandPalette();
    await tester.pumpAndSettle();
    expect(find.text('Type a command or jump to feature...'), findsOneWidget);
    appState.closeCommandPalette();
    await tester.pumpAndSettle();

    // 13. Test Overlays: AI Copilot Drawer
    appState.toggleAiCopilot();
    await tester.pumpAndSettle();
    expect(find.text('Ask Hirevix Copilot'), findsOneWidget);
    appState.closeAiCopilot();
    await tester.pumpAndSettle();

    // Return to Landing Page
    appState.navigateTo(AppScreen.home);
    await tester.pumpAndSettle();
    expect(find.textContaining('capable of'), findsAtLeastNWidgets(1));
  });
}
