"use client";

import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Loader2, Download, Wand2, Plus, Trash2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import Cookies from "js-cookie";
import dynamic from 'next/dynamic';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then(mod => mod.PDFDownloadLink),
  { ssr: false }
);

import { GET_RESUME, UPDATE_RESUME, OPTIMIZE_RESUME } from "@/lib/graphql";

// Helper for auto-resizing textareas in the WYSIWYG editor
const AutoResizeTextarea = ({ value, onChange, className, placeholder }: any) => {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = `${ref.current.scrollHeight}px`;
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
    onChange(e.target.value);
  };
  return (
    <textarea
      ref={ref}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className={`w-full bg-transparent outline-none resize-none overflow-hidden hover:bg-black/5 focus:bg-white focus:ring-1 focus:ring-black rounded transition-all placeholder:text-gray-300 ${className}`}
      rows={1}
    />
  );
};

const InvisibleInput = ({ value, onChange, className, placeholder }: any) => (
  <input
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={`bg-transparent outline-none hover:bg-black/5 focus:bg-white focus:ring-1 focus:ring-cyan-500 rounded transition-all placeholder:text-gray-300 ${className}`}
  />
);

// Optimized ATS PDF Style (For Download Only)
const pdfStyles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#fff' },
  name: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 5 },
  objective: { fontSize: 10, color: '#444', marginBottom: 20, fontStyle: 'italic', borderBottom: '1 solid #000', paddingBottom: 10 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#000', textTransform: 'uppercase', marginTop: 15, marginBottom: 8, backgroundColor: '#eee', padding: 4 },
  expItem: { marginBottom: 12 },
  expHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  company: { fontSize: 11, fontWeight: 'bold' },
  duration: { fontSize: 10, color: '#666' },
  role: { fontSize: 10, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  description: { fontSize: 9, color: '#444', lineHeight: 1.4 },
  skillSection: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  skill: { fontSize: 9, color: '#222', backgroundColor: '#f5f5f5', padding: '4 8', borderRadius: 4 },
  eduItem: { fontSize: 10, marginBottom: 6 }
});

const ResumePDF = ({ data }: { data: any }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <Text style={pdfStyles.name}>Nikhil Hadbe</Text>
      <Text style={{ fontSize: 10, color: '#0284c7', fontWeight: 'bold', marginBottom: 4 }}>Gen AI Developer</Text>
      <Text style={{ fontSize: 8.5, color: '#475569', marginBottom: 10 }}>
        nikhilhadabe31@gmail.com | +91 9021388541 | Pune, Maharashtra, India | github.com/nikhilhadabe | linkedin.com/in/nikhilhadabe
      </Text>
      <Text style={pdfStyles.objective}>{data.objective}</Text>

      <Text style={pdfStyles.sectionTitle}>{data.experienceTitle || "Work Experience"}</Text>
      {(data.experience || []).map((exp: any, i: number) => (
        <View key={i} style={pdfStyles.expItem}>
          <View style={pdfStyles.expHeader}>
            <Text style={pdfStyles.company}>{exp.company}</Text>
            <Text style={pdfStyles.duration}>{exp.duration}</Text>
          </View>
          <Text style={pdfStyles.role}>{exp.role}</Text>
          <Text style={pdfStyles.description}>{exp.description}</Text>
        </View>
      ))}

      {data.projects && data.projects.length > 0 && (
        <>
          <Text style={pdfStyles.sectionTitle}>Key Projects</Text>
          {data.projects.map((proj: any, i: number) => (
            <View key={i} style={pdfStyles.expItem}>
              <Text style={pdfStyles.company}>Project: {proj.title}</Text>
              {proj.techStack && proj.techStack.length > 0 && (
                <Text style={{ fontSize: 8, color: '#0284c7', marginBottom: 2 }}>
                  Technologies: {proj.techStack.join(' · ')}
                </Text>
              )}
              <Text style={pdfStyles.description}>Project Description: {proj.description}</Text>
              {proj.content &&
                proj.content
                  .split('\n')
                  .filter((line: string) => line.trim().length > 0)
                  .map((line: string, j: number) => (
                    <Text key={j} style={pdfStyles.description}>
                      • {line.trim()}
                    </Text>
                  ))}
            </View>
          ))}
        </>
      )}

      <Text style={pdfStyles.sectionTitle}>{data.educationTitle || "Education"}</Text>
      {(data.education || []).map((edu: any, i: number) => (
        <Text key={i} style={pdfStyles.eduItem}>• {edu.degree} — {edu.institution} ({edu.year})</Text>
      ))}

      <Text style={pdfStyles.sectionTitle}>{data.skillsTitle || "Technical Capabilities"}</Text>
      <View style={pdfStyles.skillSection}>
        {(data.skills || []).map((skill: any, i: number) => (
          <Text key={i} style={pdfStyles.skill}>{skill.name}</Text>
        ))}
      </View>

      <Text style={pdfStyles.sectionTitle}>Certifications</Text>
      <Text style={pdfStyles.eduItem}>
        HTML, CSS, JavaScript (Bharat Intern) | Machine Learning | Python | DBMS Postgres-SQL
      </Text>
    </Page>
  </Document>
);

export default function ResumeBuilder() {
  const { data: initialData, loading: isLoading } = useQuery(GET_RESUME);
  const [resumeData, setResumeData] = useState({
    objective: "",
    educationTitle: "Education",
    experienceTitle: "Professional Experience",
    skillsTitle: "Technical Capabilities",
    education: [] as any[],
    skills: [] as any[],
    experience: [] as any[],
    projects: [] as any[]
  });

  useEffect(() => {
    if (initialData?.resume) {
      setResumeData(initialData.resume);
    }
  }, [initialData]);

  const [updateResume, { loading: isSaving }] = useMutation(UPDATE_RESUME);
  const [optimizeResume, { loading: isOptimizing }] = useMutation(OPTIMIZE_RESUME);

  const handleSave = async () => {
    try {
      await updateResume({
        variables: {
          objective: resumeData.objective,
          educationTitle: resumeData.educationTitle,
          experienceTitle: resumeData.experienceTitle,
          skillsTitle: resumeData.skillsTitle,
          education: resumeData.education.map(e => JSON.stringify(e)),
          skills: resumeData.skills.map(s => JSON.stringify(s)),
          experience: resumeData.experience.map(e => JSON.stringify(e))
        }
      });
      toast.success("Resume data saved successfully.");
    } catch (err) {
      toast.error("Failed to persist data.");
    }
  };

  const handleOptimization = async () => {
    try {
      const { data } = await optimizeResume({
        variables: {
          experience: resumeData.objective,
        },
      });
      if (data?.optimizeResume) {
        const cleanedObjective = data.optimizeResume
          .replace(/^(OBJECTIVE:|\*\*OBJECTIVE:\*\*)\s*/i, "")
          .split(/\n+EXPERIENCE:/i)[0]
          .trim();
        setResumeData((prev) => ({ ...prev, objective: cleanedObjective }));
        toast.success("AI Optimization Complete.");
      }
    } catch (err) {
      toast.error("AI Optimization Failed: Server Error.");
    }
  };

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, { company: "", role: "", duration: "", description: "" }]
    });
  };

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, { institution: "", degree: "", year: "" }]
    });
  };

  const addSkill = () => {
    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, { name: "", level: 50, category: "General", icon: "" }]
    });
  };

  const removeSection = (type: 'education' | 'skills' | 'experience', index: number) => {
    const newData = { ...resumeData };
    newData[type] = (newData[type] as any[]).filter((_, i) => i !== index);
    setResumeData(newData);
  };

  if (isLoading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-cyan-400" size={48} /></div>;

  return (
    <div className="flex flex-col h-full gap-4 w-full max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-xl border border-neutral-200 shadow-sm shrink-0">
        <div>
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-1">
            RESUME BUILDER
          </p>
          <h1 className="text-2xl font-bold text-black tracking-tight">WYSIWYG Editor</h1>
          <p className="text-sm text-neutral-600 mt-0.5">Click any text below to edit live.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="bg-black hover:bg-neutral-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-semibold transition-colors disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
            SAVE
          </button>
          <button 
            onClick={handleOptimization}
            disabled={isOptimizing}
            className="bg-white hover:bg-neutral-100 text-black border border-neutral-200 px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-semibold transition-colors disabled:opacity-50"
          >
            {isOptimizing ? <Loader2 className="animate-spin" size={14} /> : <Wand2 size={14} />}
            AI OPTIMIZE
          </button>
          <PDFDownloadLink
            document={<ResumePDF data={resumeData} />}
            fileName="Nikhil_Hadbe_Resume.pdf"
            className="bg-white hover:bg-neutral-100 text-black border border-neutral-200 px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-semibold transition-colors"
          >
            {/* @ts-ignore */}
            {({ loading }) => (
              <>
                <Download size={14} />
                {loading ? 'COMPILING...' : 'DOWNLOAD PDF'}
              </>
            )}
          </PDFDownloadLink>
        </div>
      </div>

      {/* Scrollable Resume Canvas */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar rounded-xl border border-neutral-200 bg-white shadow-sm">
        <div className="w-full bg-white text-black p-5 sm:p-8 lg:p-10 font-[Helvetica,Arial,sans-serif]">
          
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-black tracking-tight">Nikhil Hadbe</h1>
            <p className="text-sm font-semibold text-sky-700 mt-0.5">Gen AI Developer</p>
            <p className="text-xs text-gray-500 mt-1 mb-3">
              nikhilhadabe31@gmail.com | +91 9021388541 | Pune, Maharashtra, India | github.com/nikhilhadabe | linkedin.com/in/nikhilhadabe
            </p>
            <div className="border-b border-black pb-4">
              <AutoResizeTextarea 
                value={resumeData.objective}
                onChange={(val: string) => setResumeData(prev => ({ ...prev, objective: val }))}
                className="text-sm text-gray-700 leading-relaxed"
                placeholder="Write your professional objective here..."
              />
            </div>
          </div>

          {/* Single-Column Document Flow (Matches .docx order) */}
          <div className="space-y-6">
            {/* Skills Section */}
            <div className="relative group/section">
              <h2 className="text-sm font-bold text-black uppercase bg-gray-100 p-1.5 mb-2 tracking-wider flex justify-between items-center group-hover/section:bg-gray-200 transition-colors">
                <InvisibleInput 
                  value={resumeData.skillsTitle}
                  onChange={(val: string) => setResumeData(prev => ({ ...prev, skillsTitle: val }))}
                  className="font-bold text-black w-2/3"
                  placeholder="Skills Title"
                />
              </h2>
              <div className="flex flex-wrap gap-2 mt-2">
                {resumeData.skills.length > 0 ? (
                  resumeData.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-md border border-gray-200 cursor-default">
                      <span className="font-medium">{skill.name}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-gray-500 italic p-2">No skills are currently marked to show on the resume. Go to the Skills tab to enable them.</div>
                )}
              </div>
            </div>

            {/* Experience Section */}
            <div className="relative group/section">
            <h2 className="text-sm font-bold text-black uppercase bg-gray-100 p-1.5 mb-4 tracking-wider flex justify-between items-center group-hover/section:bg-gray-200 transition-colors">
              <InvisibleInput 
                value={resumeData.experienceTitle}
                onChange={(val: string) => setResumeData(prev => ({ ...prev, experienceTitle: val }))}
                className="font-bold text-black w-2/3"
                placeholder="Experience Title"
              />
              <button 
                onClick={addExperience} 
                className="opacity-0 group-hover/section:opacity-100 text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-bold tracking-normal transition-opacity"
              >
                <Plus size={14} /> Add Job
              </button>
            </h2>

            {resumeData.experience.map((exp, idx) => (
              <div key={idx} className="mb-5 group/item relative pl-2 hover:border-l-2 border-cyan-400 transition-all -ml-[2px]">
                <div className="flex justify-between items-start mb-1">
                  <InvisibleInput 
                    value={exp.company}
                    onChange={(val: string) => {
                      setResumeData(prev => {
                        const newExp = [...prev.experience];
                        newExp[idx] = { ...newExp[idx], company: val };
                        return { ...prev, experience: newExp };
                      });
                    }}
                    className="font-bold text-[15px] flex-1 text-black"
                    placeholder="Company Name"
                  />
                  <div className="flex items-center gap-2">
                    <InvisibleInput 
                      value={exp.duration}
                      onChange={(val: string) => {
                        setResumeData(prev => {
                          const newExp = [...prev.experience];
                          newExp[idx] = { ...newExp[idx], duration: val };
                          return { ...prev, experience: newExp };
                        });
                      }}
                      className="text-sm text-gray-600 text-right w-36"
                      placeholder="Duration"
                    />
                    <button 
                      onClick={() => removeSection('experience', idx)}
                      className="opacity-0 group-hover/item:opacity-100 text-red-500 hover:bg-red-50 p-1 rounded transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                
                <InvisibleInput 
                  value={exp.role}
                  onChange={(val: string) => {
                    setResumeData(prev => {
                      const newExp = [...prev.experience];
                      newExp[idx] = { ...newExp[idx], role: val };
                      return { ...prev, experience: newExp };
                    });
                  }}
                  className="font-bold text-sm text-gray-800 mb-1 w-full"
                  placeholder="Role / Title"
                />

                <AutoResizeTextarea 
                  value={exp.description}
                  onChange={(val: string) => {
                    setResumeData(prev => {
                      const newExp = [...prev.experience];
                      newExp[idx] = { ...newExp[idx], description: val };
                      return { ...prev, experience: newExp };
                    });
                  }}
                  className="text-[13px] text-gray-700 leading-relaxed whitespace-pre-wrap mt-1"
                  placeholder="Describe your responsibilities and achievements..."
                />
              </div>
            ))}
          </div>

          {/* Key Projects Section */}
          {resumeData.projects && resumeData.projects.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-black uppercase bg-gray-100 p-1.5 mb-4 tracking-wider">
                Key Projects
              </h2>
              <div className="space-y-5">
                {resumeData.projects.map((proj: any, idx: number) => (
                  <div key={proj.id || idx} className="pl-3 border-l-2 border-neutral-200">
                    <h3 className="font-bold text-[14px] text-black">Project: {proj.title}</h3>
                    {proj.techStack && proj.techStack.length > 0 && (
                      <p className="text-xs text-sky-700 font-medium mt-0.5 break-words">
                        Technologies: {proj.techStack.join(" · ")}
                      </p>
                    )}
                    <p className="text-[12.5px] text-gray-700 mt-1 leading-relaxed">
                      Project Description: {proj.description}
                    </p>
                    {proj.content && (
                      <ul className="mt-1.5 space-y-1 text-[12px] text-gray-700 list-disc pl-4">
                        {proj.content
                          .split("\n")
                          .filter((line: string) => line.trim().length > 0)
                          .map((line: string, j: number) => (
                            <li key={j}>{line.trim()}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          <div>
            <h2 className="text-sm font-bold text-black uppercase bg-gray-100 p-1.5 mb-3 tracking-wider">
              Certifications
            </h2>
            <p className="text-xs text-gray-700 leading-relaxed">
              HTML, CSS, JavaScript (Bharat Intern) | Machine Learning | Python | DBMS Postgres-SQL
            </p>
          </div>

          {/* Education Section */}
          <div className="relative group/section">
            <h2 className="text-sm font-bold text-black uppercase bg-gray-100 p-1.5 mb-4 tracking-wider flex justify-between items-center group-hover/section:bg-gray-200 transition-colors">
              <InvisibleInput 
                value={resumeData.educationTitle}
                onChange={(val: string) => setResumeData(prev => ({ ...prev, educationTitle: val }))}
                className="font-bold text-black w-2/3"
                placeholder="Education Title"
              />
              <button 
                onClick={addEducation} 
                className="opacity-0 group-hover/section:opacity-100 text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-bold tracking-normal transition-opacity"
              >
                <Plus size={14} /> Add Education
              </button>
            </h2>

            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="mb-3 group/item relative flex flex-col gap-1 text-sm pl-3 border-l-2 border-neutral-200 py-1">
                <div className="flex items-start justify-between gap-2">
                  <AutoResizeTextarea 
                    value={edu.degree}
                    onChange={(val: string) => {
                      setResumeData(prev => {
                        const newEdu = [...prev.education];
                        newEdu[idx] = { ...newEdu[idx], degree: val };
                        return { ...prev, education: newEdu };
                      });
                    }}
                    className="font-semibold text-black text-sm leading-snug"
                    placeholder="Degree"
                  />
                  <button 
                    onClick={() => removeSection('education', idx)}
                    className="opacity-0 group-hover/item:opacity-100 text-red-500 hover:bg-red-50 p-1 rounded transition-all shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <AutoResizeTextarea 
                  value={edu.institution}
                  onChange={(val: string) => {
                    setResumeData(prev => {
                      const newEdu = [...prev.education];
                      newEdu[idx] = { ...newEdu[idx], institution: val };
                      return { ...prev, education: newEdu };
                    });
                  }}
                  className="text-gray-700 text-xs leading-snug"
                  placeholder="Institution"
                />
                <InvisibleInput 
                  value={edu.year}
                  onChange={(val: string) => {
                    setResumeData(prev => {
                      const newEdu = [...prev.education];
                      newEdu[idx] = { ...newEdu[idx], year: val };
                      return { ...prev, education: newEdu };
                    });
                  }}
                  className="text-gray-500 text-xs w-full"
                  placeholder="Year"
                />
              </div>
            ))}
          </div>

          </div>
        </div>
      </div>
    </div>
  );
}
