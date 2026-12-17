"use client";

import { useQuery, gql } from "@apollo/client";
import { Loader2, Download, Eye, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";

const GET_RESUME = gql`
  query GetResume {
    resume {
      objective
      education {
        institution
        degree
        year
      }
      skills {
        name
        level
        category
      }
      experience {
        company
        role
        duration
        description
      }
      projects {
        id
        title
        description
        content
        techStack
      }
    }
  }
`;

const ResumePDF = ({ data, PDFComponents }: { data: any; PDFComponents: any }) => {
  const { Document, Page, Text, View, StyleSheet } = PDFComponents;

  const pdfStyles = StyleSheet.create({
    page: { padding: 34, fontFamily: "Helvetica", backgroundColor: "#fff" },
    name: { fontSize: 22, fontWeight: "bold", color: "#000", marginBottom: 2 },
    subtitle: { fontSize: 10, color: "#0284c7", fontWeight: "bold", marginBottom: 4 },
    contact: { fontSize: 8.5, color: "#475569", marginBottom: 10, borderBottom: "1 solid #cbd5e1", paddingBottom: 8 },
    objective: { fontSize: 9.5, color: "#334155", lineHeight: 1.4, marginBottom: 10 },
    sectionTitle: {
      fontSize: 10.5,
      fontWeight: "bold",
      color: "#000",
      textTransform: "uppercase",
      marginTop: 10,
      marginBottom: 6,
      backgroundColor: "#f1f5f9",
      padding: "4 6",
    },
    expItem: { marginBottom: 8 },
    expHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
    company: { fontSize: 10, fontWeight: "bold", color: "#0f172a" },
    duration: { fontSize: 9, color: "#64748b" },
    role: { fontSize: 9.5, fontWeight: "bold", color: "#334155", marginBottom: 2 },
    description: { fontSize: 8.5, color: "#475569", lineHeight: 1.35 },
    projItem: { marginBottom: 7 },
    projTitle: { fontSize: 9.5, fontWeight: "bold", color: "#0f172a", marginBottom: 1 },
    projTech: { fontSize: 8, color: "#0284c7", marginBottom: 2 },
    skillSection: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
    skill: {
      fontSize: 8.5,
      color: "#0f172a",
      backgroundColor: "#f8fafc",
      border: "0.5 solid #cbd5e1",
      padding: "3 7",
      borderRadius: 3,
    },
    eduItem: { fontSize: 9, color: "#1e293b", marginBottom: 4 },
  });

  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        <Text style={pdfStyles.name}>Nikhil Hadbe</Text>
        <Text style={pdfStyles.subtitle}>Gen AI Developer</Text>
        <Text style={pdfStyles.contact}>
          nikhilhadabe31@gmail.com | +91 9021388541 | Pune, Maharashtra, India | github.com/nikhilhadabe | linkedin.com/in/nikhilhadabe
        </Text>

        <Text style={pdfStyles.sectionTitle}>Summary</Text>
        <Text style={pdfStyles.objective}>{data.objective}</Text>

        <Text style={pdfStyles.sectionTitle}>Work Experience</Text>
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
              <View key={i} style={pdfStyles.projItem}>
                <Text style={pdfStyles.projTitle}>Project: {proj.title}</Text>
                {proj.techStack && proj.techStack.length > 0 && (
                  <Text style={pdfStyles.projTech}>Technologies: {proj.techStack.join(" · ")}</Text>
                )}
                <Text style={pdfStyles.description}>Project Description: {proj.description}</Text>
                {proj.content &&
                  proj.content
                    .split("\n")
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

        <Text style={pdfStyles.sectionTitle}>Technical Skills</Text>
        <View style={pdfStyles.skillSection}>
          {(data.skills || []).map((skill: any, i: number) => (
            <Text key={i} style={pdfStyles.skill}>
              {skill.name}
            </Text>
          ))}
        </View>

        <Text style={pdfStyles.sectionTitle}>Education</Text>
        {(data.education || []).map((edu: any, i: number) => (
          <Text key={i} style={pdfStyles.eduItem}>
            • {edu.degree} — {edu.institution} ({edu.year})
          </Text>
        ))}

        <Text style={pdfStyles.sectionTitle}>Certifications</Text>
        <Text style={pdfStyles.eduItem}>
          HTML, CSS, JavaScript (Bharat Intern) | Machine Learning | Python | DBMS Postgres-SQL
        </Text>
      </Page>
    </Document>
  );
};

export function ResumePreview({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { data, loading, error } = useQuery(GET_RESUME);
  const [PDFComponents, setPDFComponents] = useState<any>(null);

  useEffect(() => {
    import("@react-pdf/renderer").then((mod) => setPDFComponents(mod));
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="w-full max-w-5xl h-[88vh] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xl relative flex flex-col"
        >
          <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center relative z-10">
            <h2 className="font-mono-code text-xs font-semibold text-[#0F172A] uppercase tracking-widest flex items-center gap-2">
              <Eye size={16} /> Resume Preview
            </h2>
            <div className="flex gap-3 items-center">
              {data?.resume && PDFComponents && (
                <PDFComponents.PDFDownloadLink
                  document={<ResumePDF data={data.resume} PDFComponents={PDFComponents} />}
                  fileName="Nikhil_Hadbe_Resume.pdf"
                  className="bg-[#0F172A] hover:bg-sky-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-semibold transition-colors"
                >
                  {/* @ts-ignore */}
                  {({ loading }: any) => (
                    <>
                      <Download size={14} />
                      {loading ? "Compiling..." : "Download PDF"}
                    </>
                  )}
                </PDFComponents.PDFDownloadLink>
              )}
              <button
                onClick={onClose}
                type="button"
                aria-label="Close resume preview"
                className="text-slate-500 hover:text-[#0F172A] transition-colors bg-slate-100 rounded-lg p-1.5 border border-slate-200"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 w-full bg-slate-50 relative">
            {loading || !PDFComponents ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white">
                <Loader2 className="animate-spin text-sky-600" size={36} />
                <p className="mt-3 text-xs font-mono-code text-slate-500">
                  Loading PDF Engine...
                </p>
              </div>
            ) : error || !data?.resume ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white text-red-600 font-mono-code text-sm">
                Failed to load resume data.
              </div>
            ) : (
              <PDFComponents.PDFViewer width="100%" height="100%" className="border-none absolute inset-0">
                <ResumePDF data={data.resume} PDFComponents={PDFComponents} />
              </PDFComponents.PDFViewer>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
