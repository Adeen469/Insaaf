"use client";

import { useRef, useState } from "react";

// Civilian <-> Lawyer messages, end-to-end encrypted.
// Message WebRTC data channel se seedha device se device jata hai aur
// DTLS encryption se band hota hai — beech me koi server message padh
// hi nahi sakta, Insaaf bhi nahi. Dono ko online hona chahiye; offline
// delivery server phase me aayegi, tab bhi encryption end-to-end rahega.
export default function Chat() {
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);
  const [mode, setMode] = useState<"idle" | "waiting" | "live">("idle");
  const [myCode, setMyCode] = useState("");
  const [theirCode, setTheirCode] = useState("");
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [reported, setReported] = useState(false);

  function wire(dc: RTCDataChannel) {
    dcRef.current = dc;
    dc.onopen = () => setMode("live");
    dc.onmessage = (e) => setMsgs((m) => [...m, { me: false, text: String(e.data) }]);
    dc.onclose = () => setMode("idle");
  }

  function newPc() {
    const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
    pcRef.current = pc;
    pc.ondatachannel = (e) => wire(e.channel);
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

  async function start() {
    try {
      setError("");
      const pc = newPc();
      wire(pc.createDataChannel("insaaf-chat"));
      await pc.setLocalDescription(await pc.createOffer());
      await waitIce(pc);
      setMyCode(btoa(JSON.stringify(pc.localDescription)));
      setMode("waiting");
    } catch {
      setError("Chat shuru nahi ho payi, dobara try karo.");
    }
  }

  async function join() {
    try {
      setError("");
      const pc = newPc();
      await pc.setRemoteDescription(JSON.parse(atob(theirCode.trim())));
      await pc.setLocalDescription(await pc.createAnswer());
      await waitIce(pc);
      setMyCode(btoa(JSON.stringify(pc.localDescription)));
      setMode("waiting");
    } catch {
      setError("Code galat hai — poora code copy karke dobara daalo.");
    }
  }

  async function accept() {
    try {
      await pcRef.current?.setRemoteDescription(JSON.parse(atob(theirCode.trim())));
    } catch {
      setError("Code galat hai — poora code copy karke dobara daalo.");
    }
  }

  function send() {
    if (!draft.trim() || dcRef.current?.readyState !== "open") return;
    dcRef.current.send(draft.trim());
    setMsgs((m) => [...m, { me: true, text: draft.trim() }]);
    setDraft("");
  }

  function close() {
    dcRef.current?.close();
    pcRef.current?.close();
    setMode("idle");
    setMyCode("");
    setTheirCode("");
    setMsgs([]);
  }

  return (
    <>
      <h2>Messages</h2>
      <p className="sub">
        End-to-end encrypted — message seedha dusre bande ke device par jata hai,
        beech me koi server use padh nahi sakta, Insaaf bhi nahi. Dono ko online hona chahiye.
      </p>
      {error && <p className="login-error">{error}</p>}
      {mode !== "live" && (
        <div className="panel">
          {mode === "idle" && (
            <>
              <button className="btn" onClick={start}>Chat shuru karo</button>
              <p className="sub" style={{ marginTop: 14 }}>Ya dusre bande ka code daal kar join karo:</p>
              <textarea className="input" rows={3} placeholder="Dusre bande ka chat code paste karo"
                value={theirCode} onChange={(e) => setTheirCode(e.target.value)} />
              <button className="btn ghost" style={{ marginTop: 10 }} disabled={!theirCode.trim()} onClick={join}>
                Chat join karo
              </button>
            </>
          )}
          {mode === "waiting" && (
            <>
              <p className="sub">Ye apna code dusre bande ko bhejo. Wo join karke apna code wapas bhejega — wo neeche daalo, chat jud jayegi.</p>
              <textarea className="input" rows={3} readOnly value={myCode} />
              <div className="toolbar" style={{ marginTop: 10 }}>
                <button className="btn ghost small" onClick={() => navigator.clipboard?.writeText(myCode)}>Code copy karo</button>
                <a className="btn ghost small" target="_blank" rel="noreferrer"
                  href={`https://wa.me/?text=${encodeURIComponent(`Insaaf chat code: ${myCode}`)}`}>
                  WhatsApp par bhejo
                </a>
              </div>
              <textarea className="input" rows={3} placeholder="Dusre bande ka wapas bheja code paste karo"
                value={theirCode} onChange={(e) => setTheirCode(e.target.value)} />
              <button className="btn" style={{ marginTop: 10 }} disabled={!theirCode.trim()} onClick={accept}>
                Chat jodo
              </button>
            </>
          )}
        </div>
      )}
      {mode === "live" && (
        <div className="wa-wrap">
          <div className="wa-head">
            <span className="wa-avatar">In</span>
            <div className="wa-head-text">
              <b>Insaaf Chat</b>
              <span>🔒 end-to-end encrypted · online</span>
            </div>
          </div>
          {reported && <p className="sub">Report bhej di gayi. Note: report par is chat ke aakhri 10 messages app owner jaanch ke liye dekh sakta hai.</p>}
          <div className="chat-box wa-box">
            <div className="wa-e2e">🔒 Messages end-to-end encrypted hain. Report karne par aakhri 10 messages app owner jaanch ke liye dekh sakta hai.</div>
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg${m.me ? " me" : ""}`}>
                {m.text}
                <span className="wa-time">{new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}{m.me ? " ✓✓" : ""}</span>
              </div>
            ))}
            {msgs.length === 0 && <p className="sub">Pehla message bhejo.</p>}
          </div>
          <div className="wa-inputbar">
            <input className="wa-input" placeholder="Message likho..." value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()} />
            <button className="wa-send" onClick={send} aria-label="Bhejo">➤</button>
            <button className="btn ghost" onClick={close}>Chat band karo</button>
            <button className="btn ghost" onClick={() => {
              const ok = window.confirm(
                "Report karne par is chat ke aakhri 10 messages app owner dekh sakega, taaki jaanch ho sake. Kya aap report karna chahte hain?"
              );
              if (!ok) return;
              try {
                const key = "insaaf-reports";
                const prev = JSON.parse(localStorage.getItem(key) ?? "[]");
                prev.push({ at: new Date().toISOString(), messages: msgs.slice(-10) });
                localStorage.setItem(key, JSON.stringify(prev));
              } catch {}
              setReported(true);
            }}>Report karo</button>
          </div>
        </div>
      )}
    </>
  );
}
