import 'package:flutter_test/flutter_test.dart';
import 'package:hirevix_app/main.dart';

void main() {
  testWidgets('Hirevix app smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const HirevixApp());
    expect(find.byType(HirevixApp), findsOneWidget);
  });
}
