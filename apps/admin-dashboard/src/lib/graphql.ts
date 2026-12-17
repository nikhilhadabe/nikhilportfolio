import { gql } from "@apollo/client";

// Projects
export const GET_PROJECTS = gql`
  query GetProjects {
    projects {
      id
      title
      description
      techStack
      imageUrl
      githubUrl
      liveUrl
      isFeatured
      category
      date
      startDate
      endDate
      status
      content
    }
  }
`;

export const CREATE_PROJECT = gql`
  mutation CreateProject($title: String!, $description: String!, $techStack: [String!], $imageUrl: String, $githubUrl: String, $liveUrl: String, $isFeatured: Boolean, $category: String!, $date: String, $startDate: String, $endDate: String, $status: String!, $content: String) {
    createProject(title: $title, description: $description, techStack: $techStack, imageUrl: $imageUrl, githubUrl: $githubUrl, liveUrl: $liveUrl, isFeatured: $isFeatured, category: $category, date: $date, startDate: $startDate, endDate: $endDate, status: $status, content: $content) {
      id
      title
    }
  }
`;

export const UPDATE_PROJECT = gql`
  mutation UpdateProject($id: ID!, $title: String, $description: String, $techStack: [String!], $imageUrl: String, $githubUrl: String, $liveUrl: String, $isFeatured: Boolean, $category: String, $date: String, $startDate: String, $endDate: String, $status: String, $content: String) {
    updateProject(id: $id, title: $title, description: $description, techStack: $techStack, imageUrl: $imageUrl, githubUrl: $githubUrl, liveUrl: $liveUrl, isFeatured: $isFeatured, category: $category, date: $date, startDate: $startDate, endDate: $endDate, status: $status, content: $content) {
      id
      title
    }
  }
`;

export const DELETE_PROJECT = gql`
  mutation DeleteProject($id: ID!) {
    deleteProject(id: $id)
  }
`;

// Blogs
export const GET_BLOGS = gql`
  query GetBlogs {
    blogPosts {
      id
      title
      content
      tags
      publishedAt
      status
      category
      date
    }
  }
`;

export const CREATE_BLOG = gql`
  mutation CreateBlogPost($title: String!, $content: String!, $tags: [String!]!, $status: String!, $category: String!, $date: String) {
    createBlogPost(title: $title, content: $content, tags: $tags, status: $status, category: $category, date: $date) {
      id
      title
    }
  }
`;

export const UPDATE_BLOG = gql`
  mutation UpdateBlogPost($id: ID!, $title: String, $content: String, $tags: [String!], $status: String, $category: String, $date: String) {
    updateBlogPost(id: $id, title: $title, content: $content, tags: $tags, status: $status, category: $category, date: $date) {
      id
      title
    }
  }
`;

export const DELETE_BLOG = gql`
  mutation DeleteBlogPost($id: ID!) {
    deleteBlogPost(id: $id)
  }
`;

// Settings (legacy — profile details)
export const GET_SETTINGS = gql`
  query GetSettings {
    settings {
      brandColorPrimary
      brandColorSecondary
      brandColorAccent
      brandColorSurface
      adminName
      adminBio
      profileImage
      githubUrl
      linkedinUrl
      twitterUrl
      instagramUrl
      facebookUrl
      aboutMeImages
    }
  }
`;

export const UPDATE_SETTINGS = gql`
  mutation UpdateSettings($brandColorPrimary: String, $brandColorSecondary: String, $brandColorAccent: String, $brandColorSurface: String, $adminName: String, $adminBio: String, $profileImage: String, $githubUrl: String, $linkedinUrl: String, $twitterUrl: String, $instagramUrl: String, $facebookUrl: String, $aboutMeImages: [String!]) {
    updateSettings(brandColorPrimary: $brandColorPrimary, brandColorSecondary: $brandColorSecondary, brandColorAccent: $brandColorAccent, brandColorSurface: $brandColorSurface, adminName: $adminName, adminBio: $adminBio, profileImage: $profileImage, githubUrl: $githubUrl, linkedinUrl: $linkedinUrl, twitterUrl: $twitterUrl, instagramUrl: $instagramUrl, facebookUrl: $facebookUrl, aboutMeImages: $aboutMeImages) {
      brandColorPrimary
      brandColorSecondary
      brandColorAccent
      brandColorSurface
      adminName
      adminBio
      profileImage
      githubUrl
      linkedinUrl
      twitterUrl
      instagramUrl
      facebookUrl
      aboutMeImages
    }
  }
`;

// ─── Design Token Engine ─────────────────────────────────
export const GET_THEME = gql`
  query GetTheme {
    getTheme {
      name
      mode
      tokens
      updatedAt
    }
  }
`;

export const UPDATE_THEME = gql`
  mutation UpdateTheme($tokens: JSON!) {
    updateTheme(tokens: $tokens) {
      name
      mode
      tokens
      updatedAt
    }
  }
`;

export const RESET_THEME = gql`
  mutation ResetTheme {
    resetTheme {
      name
      mode
      tokens
      updatedAt
    }
  }
`;

export const GET_SYSTEM_STATE = gql`
  query GetSystemState {
    projects { id }
    blogPosts { id }
  }
`;

// Resume & Skills
export const GET_RESUME = gql`
  query GetResume {
    resume {
      objective
      educationTitle
      experienceTitle
      skillsTitle
      education { institution degree year }
      skills { id name level category icon isVisible order }
      experience { company role duration description }
      projects { id title description content techStack }
    }
  }
`;

export const GET_SKILLS = gql`
  query GetSkills {
    skills {
      id
      name
      level
      category
      icon
      isVisible
      showOnPortfolio
      showOnResume
      order
    }
  }
`;

export const CREATE_SKILL = gql`
  mutation CreateSkill($name: String!, $level: Int!, $category: String!, $icon: String, $isVisible: Boolean, $showOnPortfolio: Boolean, $showOnResume: Boolean, $order: Int) {
    createSkill(name: $name, level: $level, category: $category, icon: $icon, isVisible: $isVisible, showOnPortfolio: $showOnPortfolio, showOnResume: $showOnResume, order: $order) {
      id
      name
    }
  }
`;

export const UPDATE_SKILL = gql`
  mutation UpdateSkill($id: ID!, $name: String, $level: Int, $category: String, $icon: String, $isVisible: Boolean, $showOnPortfolio: Boolean, $showOnResume: Boolean, $order: Int) {
    updateSkill(id: $id, name: $name, level: $level, category: $category, icon: $icon, isVisible: $isVisible, showOnPortfolio: $showOnPortfolio, showOnResume: $showOnResume, order: $order) {
      id
      name
    }
  }
`;

export const DELETE_SKILL = gql`
  mutation DeleteSkill($id: ID!) {
    deleteSkill(id: $id)
  }
`;

export const UPDATE_RESUME = gql`
  mutation UpdateResume($objective: String, $educationTitle: String, $experienceTitle: String, $skillsTitle: String, $education: [String], $skills: [String], $experience: [String]) {
    updateResume(objective: $objective, educationTitle: $educationTitle, experienceTitle: $experienceTitle, skillsTitle: $skillsTitle, education: $education, skills: $skills, experience: $experience) {
      objective
    }
  }
`;

export const OPTIMIZE_RESUME = gql`
  mutation OptimizeResume($experience: String!) {
    optimizeResume(experience: $experience)
  }
`;
