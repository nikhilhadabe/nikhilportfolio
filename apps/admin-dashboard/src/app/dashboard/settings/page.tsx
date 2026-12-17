"use client";

import { useState, useEffect, useRef } from "react";
import { User, Save, Loader2, Palette, RotateCcw, Eye, Zap, UploadCloud, Plus } from "lucide-react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_SETTINGS, UPDATE_SETTINGS, GET_THEME, UPDATE_THEME, RESET_THEME } from "@/lib/graphql";
import { toast } from "sonner";
import { getMediaUrl } from "@/lib/media";
import Cookies from "js-cookie";

const TOKEN_GROUPS = {
  "Core Palette": ["primary", "secondary", "accent", "background", "surface", "surfaceHover"],
  "Text": ["textPrimary", "textSecondary"],
  "Status": ["success", "warning", "error"],
  "Effects": ["gradientFrom", "gradientTo", "glowPrimary", "glowSecondary"],
  "Components": ["navbarBg", "cardBg", "inputBg", "buttonBg", "buttonText", "buttonHover"],
  "Borders": ["border"],
};

const TOKEN_LABELS: Record<string, string> = {
  primary: "Primary",
  secondary: "Secondary",
  accent: "Accent",
  background: "Background",
  surface: "Surface",
  surfaceHover: "Surface Hover",
  textPrimary: "Text Primary",
  textSecondary: "Text Secondary",
  border: "Border",
  success: "Success",
  warning: "Warning",
  error: "Error",
  gradientFrom: "Gradient Start",
  gradientTo: "Gradient End",
  glowPrimary: "Glow Primary",
  glowSecondary: "Glow Secondary",
  navbarBg: "Navbar",
  cardBg: "Card",
  inputBg: "Input",
  buttonBg: "Button",
  buttonText: "Button Text",
  buttonHover: "Button Hover",
};

const TOKEN_DESCRIPTIONS: Record<string, string> = {
  primary: "Main brand color. Used for buttons, active states, and primary glows.",
  secondary: "Complementary brand color. Used for accents and secondary gradients.",
  accent: "Highlights and extra visual flair. Used for decorative elements.",
  background: "Main application background. High-contrast dark recommended.",
  surface: "Card and section backgrounds. Should be lighter than main background.",
  surfaceHover: "Interactive surface states. Visible when hovering over cards.",
  textPrimary: "Primary content readability. Standard is pure white or off-white.",
  textSecondary: "Subtle descriptions and metadata. Best with a gray tone.",
  border: "UI separation and borders. Low opacity colors work best here.",
  success: "Confirmation and positive action indicators.",
  warning: "Caution and pending status indicators.",
  error: "Critical alerts and destructive action indicators.",
  gradientFrom: "Starting color for hero sections and card backgrounds.",
  gradientTo: "Ending color for hero sections and card backgrounds.",
  glowPrimary: "Ambient light effect for primary elements. Use low opacity (RGBA).",
  glowSecondary: "Ambient light effect for secondary elements. Use low opacity (RGBA).",
  navbarBg: "Navigation bar background. Glass transparency looks premium here.",
  cardBg: "Project and blog card interiors. Subtle highlights enhance depth.",
  inputBg: "Text fields and form controls. Should contrast with the surface.",
  buttonBg: "Main call-to-action background.",
  buttonText: "Legibility color for buttons (usually black or white).",
  buttonHover: "Button color on mouse hover.",
};

export default function SettingsPage() {
  // Profile Settings
  const { data: settingsData, loading: settingsLoading } = useQuery(GET_SETTINGS);
  const [updateSettings, { loading: savingSettings }] = useMutation(UPDATE_SETTINGS, {
    onCompleted: () => toast.success("Profile updated."),
    onError: (err) => toast.error(`Error: ${err.message}`)
  });

  // Theme Engine
  const { data: themeData, loading: themeLoading, refetch: refetchTheme } = useQuery(GET_THEME);
  const [updateTheme, { loading: savingTheme }] = useMutation(UPDATE_THEME, {
    onCompleted: () => { toast.success("Theme applied globally."); refetchTheme(); },
    onError: (err) => toast.error(`Error: ${err.message}`)
  });
  const [resetTheme, { loading: resetting }] = useMutation(RESET_THEME, {
    onCompleted: () => { toast.success("Theme reset to defaults."); refetchTheme(); },
    onError: (err) => toast.error(`Error: ${err.message}`)
  });

  const [profileData, setProfileData] = useState({ adminName: "", adminBio: "", profileImage: "", githubUrl: "", linkedinUrl: "", twitterUrl: "", instagramUrl: "", facebookUrl: "", brandColorPrimary: "#00f3ff", brandColorSecondary: "#bc13fe", brandColorAccent: "#06b6d4", brandColorSurface: "#0a0a0b", aboutMeImages: [] as string[] });
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<"profile" | "theme">("theme");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (settingsData?.settings) {
      const { __typename, ...clean } = settingsData.settings;
      setProfileData(clean);
    }
  }, [settingsData]);

  useEffect(() => {
    if (themeData?.getTheme?.tokens) {
      setTokens({ ...themeData.getTheme.tokens });
    }
  }, [themeData]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const { __typename, ...vars } = profileData as any;
    await updateSettings({ variables: vars });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "profile" | "about" = "profile") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    
    try {
      const token = Cookies.get("adminToken");
      const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      if (!res.ok) throw new Error("Upload failed.");
      const data = await res.json();

      if (data.url) {
        const absoluteUrl = data.url.startsWith('http') ? data.url : `${API_URL}${data.url}`;
        if (target === "profile") {
          setProfileData({ ...profileData, profileImage: absoluteUrl });
        } else {
          setProfileData({ ...profileData, aboutMeImages: [...(profileData.aboutMeImages || []), absoluteUrl] });
        }
        toast.success("Image uploaded!");
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleThemeSave = async () => {
    await updateTheme({ variables: { tokens } });
  };

  const handleTokenChange = (key: string, value: string) => {
    setTokens(prev => ({ ...prev, [key]: value }));
    // Live preview: apply immediately to DOM
    const root = document.documentElement;
    const cssMap: Record<string, string> = {
      primary: "--color-primary", secondary: "--color-secondary", accent: "--color-accent",
      background: "--color-background", surface: "--color-surface", surfaceHover: "--color-surface-hover",
      textPrimary: "--color-text-primary", textSecondary: "--color-text-secondary",
      border: "--color-border", success: "--color-success", warning: "--color-warning", error: "--color-error",
      gradientFrom: "--gradient-from", gradientTo: "--gradient-to",
      glowPrimary: "--glow-primary", glowSecondary: "--glow-secondary",
      navbarBg: "--navbar-bg", cardBg: "--card-bg", inputBg: "--input-bg",
      buttonBg: "--button-bg", buttonText: "--button-text", buttonHover: "--button-hover",
    };
    if (cssMap[key]) root.style.setProperty(cssMap[key], value);
  };

  const isColor = (val: string) => val.startsWith("#") || val.startsWith("rgb");

  if (settingsLoading || themeLoading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin" size={48} style={{ color: "var(--color-primary)" }} /></div>;

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tighter" style={{ color: "var(--color-text-primary)" }}>Settings</h1>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Manage your profile and control the global design system</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveTab("theme")}
          className={`px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
            activeTab === "theme" ? "text-black" : "border text-gray-500 hover:text-white"
          }`}
          style={activeTab === "theme" ? { backgroundColor: "var(--button-bg)" } : { borderColor: "var(--color-border)" }}
        >
          <Palette size={16} /> Design Tokens
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
            activeTab === "profile" ? "text-black" : "border text-gray-500 hover:text-white"
          }`}
          style={activeTab === "profile" ? { backgroundColor: "var(--button-bg)" } : { borderColor: "var(--color-border)" }}
        >
          <User size={16} /> Profile
        </button>
      </div>

      {/* ─── THEME TAB ─────────────────────────────────────── */}
      {activeTab === "theme" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Token Editor (left 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(TOKEN_GROUPS).map(([group, keys]) => (
              <div key={group} className="border rounded-2xl p-6 relative overflow-hidden" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
                <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(90deg, transparent, var(--color-primary), transparent)`, opacity: 0.3 }}></div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-5 flex items-center gap-2" style={{ color: "var(--color-primary)" }}>
                  <Zap size={14} /> {group}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {keys.map(key => (
                    <div key={key}>
                      <label className="block text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>
                        {TOKEN_LABELS[key] || key}
                      </label>
                      <div className="flex items-center gap-2">
                        {isColor(tokens[key] || "") && (
                          <input
                            type="color"
                            value={(tokens[key] || "").startsWith("#") ? tokens[key] : "#000000"}
                            onChange={(e) => handleTokenChange(key, e.target.value)}
                            className="w-10 h-10 bg-transparent border-none cursor-pointer rounded-lg"
                          />
                        )}
                        <input
                          type="text"
                          value={tokens[key] || ""}
                          onChange={(e) => handleTokenChange(key, e.target.value)}
                          className="flex-1 rounded-xl px-3 py-2.5 text-[11px] font-mono tracking-widest focus:outline-none transition-all"
                          style={{ backgroundColor: "var(--input-bg)", borderWidth: "1px", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
                        />
                      </div>
                      {TOKEN_DESCRIPTIONS[key] && (
                        <p className="mt-1.5 text-[9px] leading-tight opacity-40 italic" style={{ color: "var(--color-text-secondary)" }}>
                          {TOKEN_DESCRIPTIONS[key]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleThemeSave}
                disabled={savingTheme}
                className="flex-[2] py-4 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest transition-all"
                style={{ backgroundColor: "var(--button-bg)", color: "var(--button-text)", boxShadow: `0 0 30px var(--glow-primary)` }}
              >
                {savingTheme ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                SAVE & APPLY GLOBALLY
              </button>
              <button
                onClick={() => resetTheme()}
                disabled={resetting}
                className="flex-1 py-4 rounded-xl border text-xs font-black uppercase tracking-widest transition-all hover:bg-white/5 flex items-center justify-center gap-2"
                style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
              >
                {resetting ? <Loader2 size={18} className="animate-spin" /> : <RotateCcw size={18} />}
                RESET
              </button>
            </div>
          </div>

          {/* Live Preview Panel (right col) */}
          <div className="border rounded-2xl p-6 h-fit sticky top-6 space-y-5" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2" style={{ color: "var(--color-secondary)" }}>
              <Eye size={14} /> Live Preview
            </h3>

            {/* Preview: Navbar */}
            <div className="rounded-xl p-3 flex items-center justify-between" style={{ backgroundColor: "var(--navbar-bg)" }}>
              <span className="text-xs font-bold" style={{ color: "var(--color-text-primary)" }}>PORTFOLIO</span>
              <div className="flex gap-3">
                {["Home", "About", "Work"].map(l => (
                  <span key={l} className="text-[10px]" style={{ color: "var(--color-text-secondary)" }}>{l}</span>
                ))}
              </div>
            </div>

            {/* Preview: Card */}
            <div className="rounded-xl p-4 border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--color-border)" }}>
              <div className="w-full h-20 rounded-lg mb-3" style={{ background: `linear-gradient(135deg, var(--gradient-from), var(--gradient-to))` }}></div>
              <h4 className="text-sm font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>Sample Project</h4>
              <p className="text-[10px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>A brief description of this project and what it does.</p>
              <div className="flex gap-1 mt-2">
                {["React", "Node"].map(t => (
                  <span key={t} className="text-[9px] px-2 py-0.5 rounded font-bold" style={{ color: "var(--color-primary)", backgroundColor: `color-mix(in srgb, var(--color-primary) 10%, transparent)` }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Preview: Button */}
            <button className="w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all" style={{ backgroundColor: "var(--button-bg)", color: "var(--button-text)", boxShadow: `0 0 20px var(--glow-primary)` }}>
              Primary Button
            </button>

            {/* Preview: Input */}
            <input
              type="text"
              placeholder="Input field preview..."
              className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none"
              style={{ backgroundColor: "var(--input-bg)", borderWidth: "1px", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
              readOnly
            />

            {/* Preview: Status Badge */}
            <div className="flex gap-2">
              <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ color: "var(--color-success)", backgroundColor: `color-mix(in srgb, var(--color-success) 10%, transparent)` }}>Success</span>
              <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ color: "var(--color-warning)", backgroundColor: `color-mix(in srgb, var(--color-warning) 10%, transparent)` }}>Warning</span>
              <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ color: "var(--color-error)", backgroundColor: `color-mix(in srgb, var(--color-error) 10%, transparent)` }}>Error</span>
            </div>
          </div>
        </div>
      )}

      {/* ─── PROFILE TAB ───────────────────────────────────── */}
      {activeTab === "profile" && (
        <form onSubmit={handleProfileSave} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="col-span-1 border rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden h-fit" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
            <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(90deg, transparent, var(--color-primary), transparent)`, opacity: 0.3 }}></div>
            <div className="w-24 h-24 rounded-full p-1 mb-4" style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
              <div className="w-full h-full rounded-full flex items-center justify-center border-2 overflow-hidden" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-surface)" }}>
                {profileData.profileImage ? (
                  <img src={getMediaUrl(profileData.profileImage)} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={40} style={{ color: "var(--color-primary)" }} />
                )}
              </div>
            </div>
            <h2 className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>{profileData.adminName || "Admin"}</h2>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full mt-2 mb-4" style={{ color: "var(--color-secondary)", backgroundColor: `color-mix(in srgb, var(--color-secondary) 10%, transparent)`, border: `1px solid color-mix(in srgb, var(--color-secondary) 20%, transparent)` }}>ADMIN</span>
            <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{profileData.adminBio}</p>
          </div>

          {/* Configuration Form */}
          <div className="col-span-2 space-y-6">
            <div className="border rounded-2xl p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
              <h3 className="text-sm font-bold mb-6 flex items-center gap-2 uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
                <User size={16} /> Profile Details
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>Display Name</label>
                  <input
                    type="text"
                    value={profileData.adminName || ""}
                    onChange={(e) => setProfileData({...profileData, adminName: e.target.value})}
                    className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
                    style={{ backgroundColor: "var(--input-bg)", borderWidth: "1px", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>Profile Image</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="rounded-xl px-4 py-3 text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all w-full md:w-auto hover:text-black"
                      style={{ backgroundColor: "var(--color-border)", color: "var(--color-text-primary)" }}
                    >
                      {isUploading ? <Loader2 size={16} className="animate-spin" /> : <UploadCloud size={16} />}
                      {isUploading ? "UPLOADING..." : "UPLOAD NEW"}
                    </button>
                    {profileData.profileImage && (
                      <span className="text-[10px] font-mono truncate max-w-[200px]" style={{ color: "var(--color-text-secondary)" }}>
                        {profileData.profileImage.split('/').pop()}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>Professional Bio</label>
                  <textarea
                    value={profileData.adminBio || ""}
                    onChange={(e) => setProfileData({...profileData, adminBio: e.target.value})}
                    className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all h-28 resize-none leading-relaxed"
                    style={{ backgroundColor: "var(--input-bg)", borderWidth: "1px", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
                  />
                </div>
              </div>
            </div>

            {/* About Me Gallery */}
            <div className="border rounded-2xl p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
              <h3 className="text-sm font-bold mb-6 flex items-center gap-2 uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
                <UploadCloud size={16} /> About Me Gallery
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                 {profileData.aboutMeImages?.map((img, idx) => (
                    <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-white/10 relative group">
                       <img src={getMediaUrl(img)} className="w-full h-full object-cover" />
                       <button 
                          type="button"
                          onClick={() => setProfileData({ ...profileData, aboutMeImages: profileData.aboutMeImages.filter((_, i) => i !== idx) })}
                          className="absolute inset-0 bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                       >
                          <RotateCcw size={20} className="text-white" />
                       </button>
                    </div>
                 ))}
                 <button 
                    type="button"
                    onClick={() => {
                       const input = document.createElement('input');
                       input.type = 'file';
                       input.accept = 'image/*';
                       input.onchange = (e: any) => handleFileUpload(e, "about");
                       input.click();
                    }}
                    className="aspect-square rounded-xl border-2 border-dashed border-white/10 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-2 transition-all opacity-40 hover:opacity-100"
                 >
                    <Plus size={24} />
                    <span className="text-[9px] font-black tracking-widest">ADD IMAGE</span>
                 </button>
              </div>
            </div>

            <div className="border rounded-2xl p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
              <h3 className="text-sm font-bold mb-6 flex items-center gap-2 uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
                Social Profiles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "GitHub", key: "githubUrl" },
                  { label: "LinkedIn", key: "linkedinUrl" },
                  { label: "Twitter", key: "twitterUrl" },
                  { label: "Instagram", key: "instagramUrl" },
                  { label: "Facebook", key: "facebookUrl" },
                ].map((social) => (
                  <div key={social.key}>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>{social.label} URL</label>
                    <input
                      type="text"
                      placeholder={`https://${social.label.toLowerCase()}.com/...`}
                      value={(profileData as any)[social.key] || ""}
                      onChange={(e) => setProfileData({...profileData, [social.key]: e.target.value})}
                      className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
                      style={{ backgroundColor: "var(--input-bg)", borderWidth: "1px", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="px-8 py-3.5 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all"
                style={{ backgroundColor: "var(--button-bg)", color: "var(--button-text)", boxShadow: `0 0 30px var(--glow-primary)` }}
              >
                {savingSettings ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                SAVE PROFILE
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
