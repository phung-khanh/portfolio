/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { fetchAllRepositories, fetchOrgRepositories } from "@/api/github";
import ProjectCard from "@/components/Project/Components/ProjectCard";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaChartLine, FaLayerGroup } from "react-icons/fa";

export default function ProjectsPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  const GITHUB_USER = "phung-khanh";
  const selectedRepos = [
    "DevPlus_QuizWebsiteAI",
    "final",
    "noel",
    "portfolio",
    "Enterprise-Web-Development_1640",
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [personal, org1, org2] = await Promise.all([
          fetchAllRepositories(GITHUB_USER),
          fetchOrgRepositories("Team1-DevPlus"),
          fetchOrgRepositories("COMP1640-Greenwich"),
        ]);
        const combined = [...personal, ...org1, ...org2].filter((r) =>
          selectedRepos.includes(r.name),
        );
        setRepos(combined);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300 p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header: UI/UX Designer Style */}
        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold text-white mb-2"
          ></motion.h1>
          <span className="text-blue-500"></span>
        </header>

        {/* Layout Song Song (Bento Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CỘT TRÁI: DANH SÁCH DỰ ÁN (8 cột) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 mb-4 text-white font-medium">
              <FaLayerGroup className="text-blue-500" /> Featured Projects
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loading
                ? [1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-48 bg-gray-800 animate-pulse rounded-xl"
                    />
                  ))
                : repos.map((repo) => (
                    <ProjectCard key={repo.id} project={repo} />
                  ))}
            </div>
          </div>

          {/* CỘT PHẢI: CHỈ SỐ & KỸ NĂNG (4 cột) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 mb-4 text-white font-medium">
              <FaChartLine className="text-purple-500" /> Designer Insights
            </div>

            {/* GitHub Stats Card - Sử dụng API bên ngoài miễn phí */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4 shadow-xl">
              <h3 className="text-sm font-semibold mb-4 text-gray-400">
                GITHUB ECOSYSTEM
              </h3>
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USER}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=161b22`}
                alt="Stats"
                className="w-full"
              />
            </div>

            {/* Language Distribution Card */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold mb-4 text-gray-400">
                TOP LANGUAGES
              </h3>
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USER}&layout=compact&theme=tokyonight&hide_border=true&bg_color=161b22`}
                alt="Langs"
                className="w-full"
              />
            </div>

            {/* Custom UX Quote hoặc Trạng thái */}
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-6">
              <p className="italic text-blue-100 italic">
                "Design is not just what it looks like, it's how it works."
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-blue-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                AVAILABLE FOR NEW PROJECTS
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
