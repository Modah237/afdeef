"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  Video,
  Download,
  MapPin,
  Car,
  Plane,
  Truck,
  Sparkles,
  Layers,
  Gauge,
  Navigation,
  Compass,
  CheckCircle2,
  Share2,
  ChevronRight,
  ArrowLeft,
  Settings2,
} from "lucide-react";

interface Waypoint {
  name: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  distanceKm: number;
}

interface RoutePreset {
  id: string;
  title: string;
  category: "AFDEEF" | "MODAHSPACE" | "AgriCollect";
  distanceKm: number;
  vehicle: "car" | "plane" | "truck" | "walk";
  mapStyle: "satellite" | "cyber" | "sunset" | "topo";
  waypoints: Waypoint[];
}

const PRESETS: RoutePreset[] = [
  {
    id: "afdeef-tournee",
    title: "Convoi Humanitaire AFDEEF (Ngousso ➔ Bastos)",
    category: "AFDEEF",
    distanceKm: 8.4,
    vehicle: "truck",
    mapStyle: "sunset",
    waypoints: [
      { name: "Siège AFDEEF (Ngousso)", x: 18, y: 78, distanceKm: 0 },
      { name: "Poste Central / Échangeur", x: 42, y: 55, distanceKm: 3.8 },
      { name: "Centre Médico-Social (Bastos)", x: 82, y: 24, distanceKm: 8.4 },
    ],
  },
  {
    id: "modahspace-delivery",
    title: "Livraison Express MODAHSPACE (Douala ➔ Yaoundé)",
    category: "MODAHSPACE",
    distanceKm: 245,
    vehicle: "car",
    mapStyle: "cyber",
    waypoints: [
      { name: "Hub Logistique Douala (Akwa)", x: 15, y: 80, distanceKm: 0 },
      { name: "Relais Édéa", x: 45, y: 62, distanceKm: 85 },
      { name: "Client VIP Yaoundé (Omnisports)", x: 85, y: 22, distanceKm: 245 },
    ],
  },
  {
    id: "agricollect-coop",
    title: "Collecte Récoltes Coopérative AgriCollect (Bafoussam ➔ Obala)",
    category: "AgriCollect",
    distanceKm: 180,
    vehicle: "truck",
    mapStyle: "topo",
    waypoints: [
      { name: "GIC Producteurs Maïs (Bafoussam)", x: 20, y: 75, distanceKm: 0 },
      { name: "Entrepôt Froid Bafia", x: 55, y: 48, distanceKm: 110 },
      { name: "Marché Central Obala", x: 80, y: 25, distanceKm: 180 },
    ],
  },
];

export default function MapRouteStudio() {
  const [selectedPreset, setSelectedPreset] = useState<RoutePreset>(PRESETS[0]);
  const [vehicle, setVehicle] = useState<"car" | "plane" | "truck" | "walk">(PRESETS[0].vehicle);
  const [mapStyle, setMapStyle] = useState<"satellite" | "cyber" | "sunset" | "topo">("cyber");
  const [durationSec, setDurationSec] = useState<number>(6); // duration of travel animation
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // 0 to 1
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Sync preset changes
  const handleSelectPreset = (p: RoutePreset) => {
    setSelectedPreset(p);
    setVehicle(p.vehicle);
    setMapStyle(p.mapStyle);
    setProgress(0);
    setIsPlaying(false);
  };

  // Interpolate along waypoints with smooth cubic-like curve
  const getPositionAt = (t: number, wps: Waypoint[]) => {
    if (wps.length < 2) return { x: 50, y: 50, angle: 0 };
    // clamped t
    const ct = Math.max(0, Math.min(1, t));
    const totalSegments = wps.length - 1;
    const segIndex = Math.min(Math.floor(ct * totalSegments), totalSegments - 1);
    const segT = (ct * totalSegments) - segIndex;

    const p0 = wps[segIndex];
    const p1 = wps[segIndex + 1];

    // Smooth easing
    const smoothT = segT * segT * (3 - 2 * segT);
    const x = p0.x + (p1.x - p0.x) * smoothT;
    const y = p0.y + (p1.y - p0.y) * smoothT;

    // Angle of motion
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const angle = Math.atan2(dy, dx);

    return { x, y, angle };
  };

  // Main Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // 1. Draw Map Background based on mapStyle
    const drawBackground = () => {
      if (mapStyle === "cyber") {
        // Dark futuristic GPS map with glowing grid
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#090D16");
        bgGrad.addColorStop(1, "#0F172A");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Perspective 3D Grid lines
        ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
        ctx.lineWidth = 1;
        const gridSize = 40;
        for (let x = 0; x < width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Faint topographic / road contours
        ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(width * 0.3, height * 0.4, 180, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(width * 0.7, height * 0.6, 220, 0, Math.PI * 2);
        ctx.stroke();
      } else if (mapStyle === "sunset") {
        // AFDEEF Warm Sunset Radiant Map
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#1F1235");
        bgGrad.addColorStop(0.5, "#3B1845");
        bgGrad.addColorStop(1, "#180B22");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Warm radial sun glow
        const sunGrad = ctx.createRadialGradient(
          width * 0.8,
          height * 0.2,
          10,
          width * 0.8,
          height * 0.2,
          350
        );
        sunGrad.addColorStop(0, "rgba(245, 158, 11, 0.35)");
        sunGrad.addColorStop(0.5, "rgba(225, 29, 72, 0.15)");
        sunGrad.addColorStop(1, "transparent");
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, width, height);

        // Grid
        ctx.strokeStyle = "rgba(251, 113, 133, 0.08)";
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 50) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
      } else if (mapStyle === "satellite") {
        // Satellite Terrain dark
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#0B1914");
        bgGrad.addColorStop(0.5, "#13231B");
        bgGrad.addColorStop(1, "#070E0C");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Forest / Mountain blobs
        ctx.fillStyle = "rgba(22, 101, 52, 0.25)";
        ctx.beginPath();
        ctx.ellipse(width * 0.4, height * 0.45, 160, 90, 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(30, 58, 138, 0.2)";
        ctx.beginPath();
        ctx.ellipse(width * 0.75, height * 0.7, 130, 80, -0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Topographic Light/Slate
        ctx.fillStyle = "#0F172A";
        ctx.fillRect(0, 0, width, height);

        // Topo contour rings
        ctx.strokeStyle = "rgba(234, 179, 8, 0.12)";
        ctx.lineWidth = 1.2;
        for (let r = 50; r < 400; r += 45) {
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.5, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    drawBackground();

    const wps = selectedPreset.waypoints;

    // Convert % coordinates to pixels
    const pts = wps.map((p) => ({
      x: (p.x / 100) * width,
      y: (p.y / 100) * height,
      name: p.name,
      distanceKm: p.distanceKm,
    }));

    // 2. Draw Full Ghost Planned Trajectory Line
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]); // reset

    // 3. Draw Active Animated Neon Path (up to current progress)
    const currentPos = getPositionAt(progress, wps);
    const currPixel = {
      x: (currentPos.x / 100) * width,
      y: (currentPos.y / 100) * height,
    };

    // Calculate segments for traveled path
    const totalSegs = pts.length - 1;
    const currentSegIndex = Math.min(Math.floor(progress * totalSegs), totalSegs - 1);

    // Neon Glow Outer
    ctx.save();
    ctx.shadowBlur = 18;
    ctx.shadowColor = mapStyle === "sunset" ? "#EA580C" : "#00F0FF";
    ctx.lineWidth = 6;
    ctx.strokeStyle = mapStyle === "sunset" ? "#FB7185" : "#38BDF8";

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i <= currentSegIndex; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.lineTo(currPixel.x, currPixel.y);
    ctx.stroke();

    // Inner bright laser line
    ctx.shadowBlur = 4;
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();
    ctx.restore();

    // 4. Draw Waypoint Markers
    pts.forEach((pt, idx) => {
      const isReached = progress >= idx / totalSegs;
      const isStart = idx === 0;
      const isEnd = idx === pts.length - 1;

      // Glow halo
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isReached ? 12 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isReached
        ? isEnd
          ? "rgba(34, 197, 94, 0.4)"
          : isStart
          ? "rgba(56, 189, 248, 0.4)"
          : "rgba(245, 158, 11, 0.4)"
        : "rgba(255, 255, 255, 0.1)";
      ctx.fill();

      // Pin center
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isReached ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isReached
        ? isEnd
          ? "#22C55E"
          : isStart
          ? "#38BDF8"
          : "#F59E0B"
        : "#94A3B8";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();

      // Pin Label Badge
      ctx.save();
      ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      const textWidth = ctx.measureText(pt.name).width;
      const badgeX = pt.x - textWidth / 2 - 8;
      const badgeY = pt.y - 28;

      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.strokeStyle = isReached ? "#38BDF8" : "rgba(255,255,255,0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, textWidth + 16, 20, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(pt.name, badgeX + 8, badgeY + 14);
      ctx.restore();
    });

    // 5. Draw 3D Animated Vehicle at currPixel
    ctx.save();
    ctx.translate(currPixel.x, currPixel.y);
    ctx.rotate(currentPos.angle);

    // Vehicle Shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.ellipse(3, 4, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vehicle body & lighting
    if (vehicle === "plane") {
      // Sleek Airplane
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      // Fuselage
      ctx.ellipse(0, 0, 16, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Wings
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.moveTo(-2, -18);
      ctx.lineTo(4, 0);
      ctx.lineTo(-2, 18);
      ctx.lineTo(-6, 0);
      ctx.fill();
      // Tail
      ctx.fillStyle = "#E11D48";
      ctx.beginPath();
      ctx.moveTo(-14, -7);
      ctx.lineTo(-11, 0);
      ctx.lineTo(-14, 7);
      ctx.fill();
    } else if (vehicle === "truck") {
      // Humanitarian Truck
      ctx.fillStyle = "#E11D48";
      ctx.beginPath();
      ctx.roundRect(-16, -9, 22, 18, 3);
      ctx.fill();
      // Cabin
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(6, -8, 10, 16, 2);
      ctx.fill();
      // Windshield
      ctx.fillStyle = "#38BDF8";
      ctx.fillRect(10, -6, 4, 12);
      // Headlights glow
      ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
      ctx.beginPath();
      ctx.arc(17, -5, 3, 0, Math.PI * 2);
      ctx.arc(17, 5, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Modern SUV / Car
      ctx.fillStyle = "#1D4ED8";
      ctx.beginPath();
      ctx.roundRect(-14, -8, 28, 16, 6);
      ctx.fill();
      // Roof / Glass
      ctx.fillStyle = "#93C5FD";
      ctx.beginPath();
      ctx.roundRect(-6, -6, 14, 12, 3);
      ctx.fill();
      // Headlights
      ctx.fillStyle = "#FDE047";
      ctx.fillRect(14, -6, 2, 3);
      ctx.fillRect(14, 3, 2, 3);
    }

    // Exhaust Jet / Particle trail behind vehicle
    ctx.beginPath();
    ctx.arc(-18, 0, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.6)";
    ctx.fill();

    ctx.restore();

    // 6. HUD Live Odometer Overlay (Bottom Left)
    const currentDistance = (progress * selectedPreset.distanceKm).toFixed(1);
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(20, height - 70, 200, 50, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#94A3B8";
    ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText("DISTANCE PARCOURUE", 35, height - 52);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.fillText(`${currentDistance} km`, 35, height - 28);

    ctx.fillStyle = "#38BDF8";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(`/ ${selectedPreset.distanceKm} km`, 125, height - 28);
    ctx.restore();
  }, [progress, selectedPreset, vehicle, mapStyle]);

  // Animation Loop Handler
  useEffect(() => {
    if (!isPlaying) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      startTimeRef.current = null;
      return;
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = (timestamp - startTimeRef.current) / 1000;
      const nextProgress = Math.min(1, elapsed / durationSec);

      setProgress(nextProgress);

      if (nextProgress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
        if (isRecording && mediaRecorderRef.current) {
          mediaRecorderRef.current.stop();
        }
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, durationSec, isRecording]);

  // Video Recording with MediaRecorder
  const handleStartRecording = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Reset animation
    setProgress(0);
    setIsPlaying(false);
    setRecordedVideoUrl(null);
    recordedChunksRef.current = [];

    // Capture canvas stream at 30/60 fps
    const stream = canvas.captureStream(60);
    const options = { mimeType: "video/webm; codecs=vp9" };

    try {
      const recorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedVideoUrl(url);
        setIsRecording(false);
      };

      recorder.start();
      setIsRecording(true);
      setIsPlaying(true);
    } catch (err) {
      console.error("Recording error:", err);
      // Fallback without mimeType option
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (e) => recordedChunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        setRecordedVideoUrl(URL.createObjectURL(blob));
        setIsRecording(false);
      };
      recorder.start();
      setIsRecording(true);
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au site AFDEEF
            </Link>
            <div className="h-4 w-px bg-slate-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-pink-500/20 text-pink-400 border border-pink-500/30">
                <Compass className="w-4 h-4" />
              </span>
              <h1 className="text-sm font-black tracking-tight text-white">
                3D Map Route Studio <span className="text-pink-400 text-xs font-bold font-mono">v1.0</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Export Vidéo MP4/WebM Intégré
            </span>
          </div>
        </div>
      </header>

      {/* Main Studio Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Canvas Preview (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl bg-black aspect-16/10 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={800}
                height={500}
                className="w-full h-full object-contain"
              />

              {/* Status pill overlay */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700 text-xs font-bold">
                <span className="text-pink-400">{selectedPreset.category}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-200">{selectedPreset.title.split("(")[0]}</span>
              </div>

              {/* Recording indicator */}
              {isRecording && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-rose-950/90 text-rose-300 border border-rose-800 px-3 py-1.5 rounded-full text-xs font-black animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  ENREGISTREMENT VIDÉO ACTIF...
                </div>
              )}
            </div>

            {/* Playback & Export Controls Bar */}
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#BE185D] to-[#1D4ED8] hover:opacity-90 text-white shadow-md transition-all cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                  {isPlaying ? "Pause" : "Lancer l'Animation"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setProgress(0);
                  }}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                  title="Recommencer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Scrubber Slider */}
              <div className="flex-1 min-w-[140px] max-w-xs flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.005"
                  value={progress}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setProgress(parseFloat(e.target.value));
                  }}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />
                <span className="font-mono text-xs text-slate-400 font-bold w-10 text-right">
                  {Math.round(progress * 100)}%
                </span>
              </div>

              {/* Export Button */}
              <button
                type="button"
                onClick={handleStartRecording}
                disabled={isRecording}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  isRecording
                    ? "bg-rose-900/50 text-rose-300 border border-rose-800"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg hover:scale-102"
                }`}
              >
                <Video className="w-4 h-4" />
                {isRecording ? "Capture en cours..." : "Générer la Vidéo"}
              </button>
            </div>

            {/* Video Download Ready Alert */}
            {recordedVideoUrl && (
              <div className="p-4 rounded-2xl bg-emerald-950/70 border-2 border-emerald-500/50 flex items-center justify-between text-xs text-emerald-200 animate-fadeIn">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-black text-white text-sm">Vidéo générée avec succès !</p>
                    <p className="text-[11px] text-emerald-300">
                      Prête pour publication directe sur Instagram Reels, TikTok ou WhatsApp Status.
                    </p>
                  </div>
                </div>
                <a
                  href={recordedVideoUrl}
                  download={`route_${selectedPreset.id}.webm`}
                  className="inline-flex items-center gap-2 font-black px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md cursor-pointer shrink-0 ml-3"
                >
                  <Download className="w-4 h-4" />
                  Télécharger (WebM/MP4)
                </a>
              </div>
            )}
          </div>

          {/* Right Controls Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Presets Selection */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Navigation className="w-4 h-4 text-pink-400" />
                1. Choisir le Trajet / Scénario
              </h3>
              <div className="space-y-2.5">
                {PRESETS.map((p) => {
                  const isSelected = selectedPreset.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(p)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-pink-950/30 border-pink-500/80 text-white shadow-sm"
                          : "bg-slate-800/50 border-slate-800 hover:border-slate-700 text-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-black text-pink-400 mb-1">
                        <span>{p.category}</span>
                        <span className="font-mono text-slate-400">{p.distanceKm} km</span>
                      </div>
                      <p className="text-xs font-bold leading-snug">{p.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vehicle & Style Customization */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 shadow-xl">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-blue-400" />
                2. Personnalisation Visuelle
              </h3>

              {/* Véhicule */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400">Type de Véhicule</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "truck", label: "Camion Convoi", icon: Truck },
                    { id: "car", label: "Voiture SUV", icon: Car },
                    { id: "plane", label: "Avion / Jet", icon: Plane },
                  ].map((v) => {
                    const Icon = v.icon;
                    const active = vehicle === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVehicle(v.id as any)}
                        className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          active
                            ? "bg-blue-600 text-white border-blue-400 shadow-md"
                            : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{v.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Style de Carte */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400">Ambiance de Carte</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "cyber", label: "GPS Cyber Néon", color: "bg-sky-500" },
                    { id: "sunset", label: "AFDEEF Golden Sunset", color: "bg-rose-500" },
                    { id: "satellite", label: "Satellite Réel", color: "bg-emerald-500" },
                    { id: "topo", label: "Relief Topographique", color: "bg-amber-500" },
                  ].map((s) => {
                    const active = mapStyle === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setMapStyle(s.id as any)}
                        className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                          active
                            ? "bg-slate-800 text-white border-pink-500 shadow-sm"
                            : "bg-slate-800/40 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Durée Animation */}
              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-400">Durée de l'animation</span>
                  <span className="text-pink-400 font-mono">{durationSec} secondes</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={durationSec}
                  onChange={(e) => setDurationSec(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>

            {/* Démystification Malak TV / Hype Guide */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-pink-950/30 to-purple-950/20 border border-pink-900/40 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-black text-pink-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                La Vérité Technique (Zéro Hype)
              </div>
              <p className="text-slate-300 leading-relaxed font-medium">
                Contrairement aux Reels promettant une <em>« commande magique Claude »</em>, ce rendu 3D fonctionne grâce à un moteur <strong>HTML5 Canvas + Splines</strong> avec capture de flux vidéo native <strong>MediaRecorder</strong>.
              </p>
              <div className="p-3 bg-black/40 rounded-xl font-mono text-[11px] text-emerald-400 border border-slate-800">
                100% exécuté dans le navigateur • Sans abonnement payant • Export MP4 instantané
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
