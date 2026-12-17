export class MockExperienceRepository {
  private experiences = [
    {
      id: "exp-1",
      company: "Noventis Pvt Ltd., Pune",
      role: "Gen AI Developer",
      duration: "Dec 2025 – Present",
      description:
        "Building AI-powered computer vision services (people, vehicle, face and number-plate recognition) using Python, FastAPI and ONNX Runtime, alongside scalable React.js & Node.js platforms.",
    },
    {
      id: "exp-2",
      company: "AI & Computer Vision R&D",
      role: "Desktop HDR & Vision Systems Engineer",
      duration: "2025 – 2026",
      description:
        "Engineered a 100% offline 9-stage AI Real Estate HDR Editor (PyQt6, PyTorch, YOLOv8-seg, SAM 2, LibRaw) running on Apple Silicon MPS and NVIDIA CUDA with 86 automated tests.",
    },
    {
      id: "exp-3",
      company: "Full-Stack & Fintech Systems",
      role: "Backend & Platform Engineer",
      duration: "2024 – 2025",
      description:
        "Built a TransUnion CIBIL & CRIF Highmark credit platform (Java 21, Spring Boot 3, PostgreSQL) and a multi-tenant Manufacturing ERP (TypeScript, Node.js, Prisma, MySQL, 4,700+ tests).",
    },
  ];

  async getAll(): Promise<any[]> {
    return this.experiences;
  }
}
