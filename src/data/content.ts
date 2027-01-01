import type { AssetId } from "@/lib/assets";
type Project = { name: string; kind: string; asset: AssetId; status?: string; summary: string; parts: string; stack: string; note?: string; repo?: string };
export const projects: Project[] = [
  { name: "WildID", kind: "Wildlife technology, computer vision", asset: "wildid", status: "Prototype", summary: "Identifies individual tigers from their visual patterns.", parts: "Tiger segmentation, stripe-pattern extraction, pose estimation, identity matching, synthetic dataset generation, conservation dashboard, persistent-memory RAG chatbot.", stack: "Python, Blender Python API, OpenCV, RAG", note: "Special Mention and ₹5,000 prize, WILDHACK 2K26." },
  { name: "Vision-Based Autonomous Navigation", kind: "Robotics, computer vision", asset: "ugv", summary: "Helps an unmanned ground vehicle read its surroundings and find a way through outdoor terrain.", parts: "Depth estimation, object detection, obstacle segmentation, depth-to-polar conversion, YOLO fusion, Follow-the-Gap planning, safety filtering.", stack: "Python, YOLOv8, OpenCV, depth estimation" },
  { name: "WhTUI", kind: "Developer tools, automation", asset: "whtui", summary: "Use WhatsApp from a terminal, entirely by keyboard.", parts: "Persistent Chromium context, terminal UI, live DOM observation, keyboard navigation, search and commands, session persistence.", stack: "Node.js, Playwright", repo: "https://github.com/HanshalBobate/WhTUI" },
  { name: "G1Saathi", kind: "Agentic AI, local AI", asset: "g1saathi", summary: "A local-first healthcare information assistant that answers from sources, in English, Hindi, Marathi and Hinglish.", parts: "Retrieval-augmented generation, multi-agent orchestration, safety validation, source-grounded responses, multilingual processing.", stack: "Ollama, LangChain, ChromaDB, Flask, FastAPI" },
  { name: "Smart Energy Optimisation", kind: "Embedded systems", asset: "energy", status: "Patent application in progress", summary: "Switches fans and lights according to whether anyone is in the room, to cut wasted electricity.", parts: "ESP32 occupancy detection with automatic appliance control.", stack: "ESP32, Embedded C, sensors" },
  { name: "Bird Identification Web App", kind: "Wildlife technology", asset: "birdid", status: "Under development", summary: "A web app for identifying birds. Image recognition and ranking are not yet verified features.", parts: "Separate frontend and backend, session-based state, YOLOv8 exploration.", stack: "Python, Flask, OpenCV" },
];
export const skills = [
  ["Programming", "C, Python, C++, Java, JavaScript"],
  ["Backend", "Flask, FastAPI, REST APIs, SQLite, modular architecture, authentication and sessions"],
  ["AI and ML", "Computer vision, OpenCV, NumPy, Pandas, supervised and unsupervised learning, local LLMs, RAG"],
  ["Systems", "Git, Linux exposure, networking, databases, memory management, ESP32"],
  ["Data structures and algorithms", "Trees, graphs, BFS, DFS, dynamic programming, linked lists, stacks, queues, sorting"],
];
export const recognition = [
  ["2026", "Special Mention and ₹5,000 prize, WILDHACK 2K26 (Ballarpur Institute of Technology with Tadoba-Andhari Tiger Reserve and Synora Labs)"],
  ["2026", "Cleared Smart India Hackathon internal selection"],
  ["2026", "Participated in Pan India Hackathon"],
  ["March 2026", "Google Cloud Computing Foundations Certificate"],
  ["", "Participated in HackNagpur 2.0 and ECOTHON"],
  ["", "Competitive programming"],
];
