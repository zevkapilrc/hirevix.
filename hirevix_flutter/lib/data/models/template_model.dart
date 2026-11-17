class TemplateModel {
  final String id;
  final String title;
  final String category;
  final String description;
  final double atsScore;
  final int usageCount;
  final String primaryColorHex;
  final bool isPopular;
  final bool isAtsOptimized;

  TemplateModel({
    required this.id,
    required this.title,
    required this.category,
    required this.description,
    required this.atsScore,
    required this.usageCount,
    required this.primaryColorHex,
    this.isPopular = false,
    this.isAtsOptimized = true,
  });

  static List<TemplateModel> mockTemplates() {
    return [
      TemplateModel(
        id: 'ats_executive',
        title: 'Executive Burgundy',
        category: 'ATS-Friendly',
        description: 'Refined single-column layout engineered specifically for Fortune 500 ATS parsers with clear hierarchy.',
        atsScore: 98.4,
        usageCount: 42100,
        primaryColorHex: '#650015',
        isPopular: true,
        isAtsOptimized: true,
      ),
      TemplateModel(
        id: 'modern_minimal',
        title: 'Modern Minimalist',
        category: 'Minimal',
        description: 'Crisp sans-serif typography, generous margins, and razor-sharp separation of technical competencies.',
        atsScore: 96.8,
        usageCount: 38400,
        primaryColorHex: '#171418',
        isPopular: true,
        isAtsOptimized: true,
      ),
      TemplateModel(
        id: 'tech_architect',
        title: 'Silicon Architect',
        category: 'Modern',
        description: 'Designed for engineering leaders with designated architectural highlights and quantified metrics.',
        atsScore: 95.2,
        usageCount: 29150,
        primaryColorHex: '#7A1026',
        isPopular: false,
        isAtsOptimized: true,
      ),
      TemplateModel(
        id: 'consulting_elite',
        title: 'Strategy & Advisory',
        category: 'Executive',
        description: 'Classic serif headlines paired with data-driven bullet structures tailored for management consulting.',
        atsScore: 97.0,
        usageCount: 21800,
        primaryColorHex: '#3A000B',
        isPopular: false,
        isAtsOptimized: true,
      ),
      TemplateModel(
        id: 'creative_director',
        title: 'Product & Design Lead',
        category: 'Creative',
        description: 'Editorial grid system emphasizing portfolio links, design systems, and cross-functional leadership.',
        atsScore: 92.5,
        usageCount: 16700,
        primaryColorHex: '#8C1D36',
        isPopular: false,
        isAtsOptimized: false,
      ),
    ];
  }
}
