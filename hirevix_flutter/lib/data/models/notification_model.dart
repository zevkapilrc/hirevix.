import 'package:flutter/material.dart';

enum NotificationCategory {
  job,
  resume,
  interview,
  career,
  learning,
  system,
}

class NotificationItem {
  final String id;
  final String title;
  final String description;
  final String timeAgo;
  final NotificationCategory category;
  bool isRead;

  NotificationItem({
    required this.id,
    required this.title,
    required this.description,
    required this.timeAgo,
    required this.category,
    this.isRead = false,
  });

  IconData get icon {
    switch (category) {
      case NotificationCategory.job:
        return Icons.work_outline_rounded;
      case NotificationCategory.resume:
        return Icons.description_outlined;
      case NotificationCategory.interview:
        return Icons.video_call_outlined;
      case NotificationCategory.career:
        return Icons.trending_up_rounded;
      case NotificationCategory.learning:
        return Icons.school_outlined;
      case NotificationCategory.system:
        return Icons.notifications_none_rounded;
    }
  }

  static List<NotificationItem> mockNotifications() {
    return [
      NotificationItem(
        id: 'notif-1',
        title: 'New High-Match Job Found (94%)',
        description: 'Lead Full-Stack AI Engineer at Synthetix AI Labs matches your current profile and tech stack.',
        timeAgo: '12m ago',
        category: NotificationCategory.job,
        isRead: false,
      ),
      NotificationItem(
        id: 'notif-2',
        title: 'ATS Resume Diagnostic Finished',
        description: 'Your Silicon Architect resume scored 88/100. 3 high-impact quantified improvements identified.',
        timeAgo: '1h ago',
        category: NotificationCategory.resume,
        isRead: false,
      ),
      NotificationItem(
        id: 'notif-3',
        title: 'Upcoming Mock Interview Reminder',
        description: 'System Architecture & Concurrency practice round scheduled for tomorrow at 10:00 AM.',
        timeAgo: '3h ago',
        category: NotificationCategory.interview,
        isRead: false,
      ),
      NotificationItem(
        id: 'notif-4',
        title: 'Skill Gap Milestone Unlocked',
        description: 'You completed Distributed Caching course on Redis & Kafka. Ready for Tier 1 Enterprise roles.',
        timeAgo: '1d ago',
        category: NotificationCategory.learning,
        isRead: true,
      ),
      NotificationItem(
        id: 'notif-5',
        title: 'Workforce Platform Security Update',
        description: 'Multi-factor authentication and SOC2 compliance validation successfully applied to your account.',
        timeAgo: '2d ago',
        category: NotificationCategory.system,
        isRead: true,
      ),
    ];
  }
}
