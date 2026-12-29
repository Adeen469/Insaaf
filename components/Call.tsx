"use client";

import { useRef, useState } from "react";

// Lawyer <-> Civilian voice/video call (WebRTC, peer-to-peer).
// Abhi server/signaling nahi hai, isliye dono side ek "call code" exchange
// karte hain (WhatsApp par bhej do). Server phase me ye one-click ho jayega.
// Call seedha device se device jaati hai — Insaaf server beech me nahi aata.
export default function Call() {
  const localRef = useRef<HTMLVideoElement>(null);
  const remoteRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [mode, setMode] = useState<"idle" | "calling" | "joining" | "live">("idle");
  const [myCode, setMyCode] = useState("");
  const [theirCode, setTheirCode] = useState("");
  const [video, setVideo] = useState(true);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");

  async function setup() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video });
    streamRef.current = stream;
    if (localRef.current) localRef.current.srcObject = stream;
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    pcRef.current = pc;
    stream.getTracks().forEach((t) => pc.addTrack(t, stream));
    pc.ontrack = (e) => {
      if (remoteRef.current) remoteRef.current.srcObject = e.streams[0];
      setMode("live");
    };
    return pc;
  }

  function waitIce(pc: RTCPeerConnection): Promise<void> {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === "complete") return resolve();
      const check = () => {
        if (pc.iceGatheringState === "complete") {
          pc.removeEventListener("icegatheringstatechange", check);
          resolve();
        }
      };
      pc.addEventListener("icegatheringstatechange", check);
      setTimeout(resolve, 4000);
    });
  }

  async function startCall() {
    try {
      setError("");
      const pc = await setup();
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await waitIce(pc);
      setMyCode(btoa(JSON.stringify(pc.localDescription)));
      setMode("calling");
    } catch {
      setError("Camera/mic ki permission nahi mili. Browser me allow karo.");
    }
  }

  async function acceptAnswer() {
    try {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(JSON.parse(atob(theirCode.trim())));
      setMode("live");
    } catch {
      setError("Code galat hai — poora code copy karke dobara daalo.");
    }
  }

  async function joinCall() {
    try {
      setError("");
      const pc = await setup();
      await pc.setRemoteDescription(JSON.parse(atob(theirCode.trim())));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      await waitIce(pc);
      setMyCode(btoa(JSON.stringify(pc.localDescription)));
      setMode("joining");
    } catch {
      setError("Code galat hai ya camera/mic permission nahi mili.");
    }
  }

  function endCall() {
    pcRef.current?.close();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    pcRef.current = null;
    streamRef.current = null;
    setMode("idle");
    setMyCode("");
    setTheirCode("");
  }

  function toggleMute() {
    streamRef.current?.getAudioTracks().forEach((t) => (t.enabled = muted));
    setMuted(!muted);
  }

  return (
    <>
      <h2>Voice / Video Call</h2>
      <p className="sub">
        Lawyer aur Civilian ke beech seedhi call — call device se device jaati hai,
        beech me koi server nahi. Dono ko isi page par hona chahiye.
      </p>
      <div className="call-grid">
        <div className="call-box">
          <video ref={remoteRef} autoPlay playsInline className="call-video" />
          <span>Dusra banda</span>
        </div>
        <div className="call-box">
          <video ref={localRef} autoPlay playsInline muted className="call-video" />
          <span>Aap</span>
        </div>
      </div>
      {error && <p className="login-error">{error}</p>}
      <div className="panel" style={{ marginTop: 16 }}>
        {mode === "idle" && (
          <>
            <label className="chip">
              <input type="checkbox" checked={video} onChange={(e) => setVideo(e.target.checked)} /> Video call
              (band = sirf voice)
            </label>
            <div className="toolbar" style={{ marginTop: 14 }}>
              <button className="btn" onClick={startCall}>Call shuru karo</button>
            </div>
            <p className="sub">Ya dusre bande ka code daal kar call join karo:</p>
            <textarea className="input" rows={3} placeholder="Dusre bande ka call code yahan paste karo"
              value={theirCode} onChange={(e) => setTheirCode(e.target.value)} />
            <button className="btn ghost" style={{ marginTop: 10 }} disabled={!theirCode.trim()} onClick={joinCall}>
              Call join karo
            </button>
          </>
        )}
        {(mode === "calling" || mode === "joining") && (
          <>
            <p className="sub">
              {mode === "calling"
                ? "Ye apna code dusre bande ko bhejo (WhatsApp par). Wo join karke apna code wapas bhejega — wo code neeche daalo."
                : "Ye apna code pehle bande ko wapas bhejo. Uske daalte hi call jud jayegi."}
            </p>
            <textarea className="input" rows={3} readOnly value={myCode} />
            <div className="toolbar" style={{ marginTop: 10 }}>
              <button className="btn ghost small" onClick={() => navigator.clipboard?.writeText(myCode)}>Code copy karo</button>
              <a className="btn ghost small" target="_blank" rel="noreferrer"
                href={`https://wa.me/?text=${encodeURIComponent(`Insaaf call code: ${myCode}`)}`}>
                WhatsApp par bhejo
              </a>
            </div>
            {mode === "calling" && (
              <>
                <textarea className="input" rows={3} placeholder="Dusre bande ka wapas bheja code yahan paste karo"
                  value={theirCode} onChange={(e) => setTheirCode(e.target.value)} />
                <button className="btn" style={{ marginTop: 10 }} disabled={!theirCode.trim()} onClick={acceptAnswer}>
                  Call jodo
                </button>
              </>
            )}
          </>
        )}
        {mode !== "idle" && (
          <div className="toolbar" style={{ marginTop: 14 }}>
            <button className="btn ghost" onClick={toggleMute}>{muted ? "Unmute" : "Mute"}</button>
            <button className="btn danger-btn" onClick={endCall}>Call khatam karo</button>
          </div>
        )}
      </div>
    </>
  );
}
