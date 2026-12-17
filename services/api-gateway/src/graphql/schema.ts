import gql from 'graphql-tag';

export const typeDefs = gql`
  scalar JSON

  type Project {
    id: ID!
    title: String!
    description: String!
    techStack: [String!]
    imageUrl: String
    githubUrl: String
    liveUrl: String
    content: String
    category: String!
    isFeatured: Boolean!
    date: String
    startDate: String
    endDate: String
    status: String!
    createdAt: String!
  }

  type BlogPost {
    id: ID!
    title: String!
    slug: String!
    content: String!
    authorId: String!
    tags: [String!]!
    publishedAt: String!
    status: String!
    category: String!
    date: String
  }

  type ContactMessage {
    id: ID!
    name: String!
    email: String!
    message: String!
    status: String!
    createdAt: String!
  }

  type Experience {
    id: ID!
    company: String!
    role: String!
    duration: String!
    description: String!
  }

  type Education {
    institution: String!
    degree: String!
    year: String!
  }

  type Skill {
    id: ID!
    name: String!
    level: Int!
    category: String!
    icon: String
    isVisible: Boolean
    showOnPortfolio: Boolean
    showOnResume: Boolean
    order: Int
  }

  type Resume {
    objective: String!
    educationTitle: String
    experienceTitle: String
    skillsTitle: String
    education: [Education!]!
    experience: [Experience!]!
    skills: [Skill!]!
    projects: [Project!]!
  }

  type GithubStats {
    totalContributions: Int!
    weeks: [Int!]!
  }

  type Settings {
    brandColorPrimary: String!
    brandColorSecondary: String!
    brandColorAccent: String!
    brandColorSurface: String!
    adminName: String!
    adminBio: String!
    profileImage: String
    githubUrl: String
    linkedinUrl: String
    twitterUrl: String
    instagramUrl: String
    facebookUrl: String
    aboutMeImages: [String!]
  }

  type Theme {
    name: String!
    mode: String!
    tokens: JSON!
    updatedAt: String!
  }

  type ChatMessage {
    id: ID!
    text: String!
    aiResponse: String
    createdAt: String!
  }

  type Query {
    projects: [Project!]!
    project(id: ID!): Project
    blogPosts: [BlogPost!]!
    blogPost(slug: String!): BlogPost
    messages: [ContactMessage!]!
    chatHistory: [ChatMessage!]!
    experiences: [Experience!]!
    githubStats(username: String!): GithubStats
    settings: Settings!
    resume: Resume!
    getTheme: Theme!
    skills: [Skill!]!
    skill(id: ID!): Skill
  }

  type Mutation {
    createProject(
      title: String!, 
      description: String!, 
      techStack: [String!], 
      imageUrl: String, 
      githubUrl: String, 
      liveUrl: String, 
      content: String, 
      category: String!, 
      isFeatured: Boolean,
      date: String,
      startDate: String,
      endDate: String,
      status: String!
    ): Project!
    
    updateProject(
      id: ID!, 
      title: String, 
      description: String, 
      techStack: [String!], 
      imageUrl: String, 
      githubUrl: String, 
      liveUrl: String, 
      content: String, 
      category: String, 
      isFeatured: Boolean, 
      date: String, 
      startDate: String,
      endDate: String,
      status: String
    ): Project
    
    deleteProject(id: ID!): Boolean!

    createBlogPost(title: String!, content: String!, tags: [String!]!, status: String!, category: String!, date: String): BlogPost!
    updateBlogPost(id: ID!, title: String, content: String, tags: [String!], status: String, category: String, date: String): BlogPost!
    deleteBlogPost(id: ID!): Boolean!
    sendMessage(name: String!, email: String!, message: String!): ContactMessage!
    markMessageAsRead(id: ID!): ContactMessage!
    deleteMessage(id: ID!): Boolean!
    askAI(query: String!, context: String!): String!
    optimizeResume(experience: String!): String!
    
    updateSettings(
      brandColorPrimary: String,
      brandColorSecondary: String,
      brandColorAccent: String,
      brandColorSurface: String,
      adminName: String,
      adminBio: String,
      profileImage: String,
      githubUrl: String,
      linkedinUrl: String,
      twitterUrl: String,
      instagramUrl: String,
      facebookUrl: String,
      aboutMeImages: [String!]
    ): Settings!

    updateTheme(tokens: JSON!): Theme!
    resetTheme: Theme!

    updateResume(
      objective: String,
      educationTitle: String,
      experienceTitle: String,
      skillsTitle: String,
      education: [String],
      skills: [String],
      experience: [String],
      experienceIds: [ID],
      projectIds: [ID]
    ): Resume!

    createSkill(name: String!, level: Int!, category: String!, icon: String, isVisible: Boolean, showOnPortfolio: Boolean, showOnResume: Boolean, order: Int): Skill!
    updateSkill(id: ID!, name: String, level: Int, category: String, icon: String, isVisible: Boolean, showOnPortfolio: Boolean, showOnResume: Boolean, order: Int): Skill
    deleteSkill(id: ID!): Boolean!

    login(email: String!, password: String!): String!
  }
`;
