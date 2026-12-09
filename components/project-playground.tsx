"use client";

import React, { useState } from "react";
import { playCoinSfx, playStompSfx, playTapSfx } from "./arcade-sound";

export function ProjectPlayground({ projectKey }: { projectKey: string }) {
  const [otSeverity, setOtSeverity] = useState<"nominal" | "fire" | "plc">("nominal");
  const [escalatedRole, setEscalatedRole] = useState<"Watch Officer" | "Chief Engineer" | "Audit Log">("Watch Officer");
  const [symptoms, setSymptoms] = useState<string[]>(["Fever", "Fatigue"]);
  const [threshold, setThreshold] = useState(78);

  if (projectKey === "marisafe") {
    const statusMap = {
      nominal: {
        zone: "Engine Room · Deck 2",
        signal: "All PLC registers & smoke loops verified",
        action: "Scheduled Audit Ready",
      },
      fire: {
        zone: "Galley & Auxiliary Bay",
        signal: "Thermal rate-of-rise threshold exceeded (+18°C/min)",
        action: "Bridge Fire Alert: CO2 Damper Check",
      },
      plc: {
        zone: "Propulsion PLC · Modbus TCP",
        signal: "Unauthorized register write attempt detected on OT subnet",
        action: "OT Isolation Rule: Escalated to Chief Engineer",
      },
    } as const;
    const current = statusMap[otSeverity];

    return (
      <div className="playground-box">
        <div className="playground-head">
          <strong>Vessel Safety &amp; OT Escalation Console</strong>
          <span>Simulate a fire or PLC/SCADA anomaly and switch operator views</span>
        </div>
        <div className="playground-controls">
          <button
            type="button"
            className={`pg-btn${otSeverity === "nominal" ? " active" : ""}`}
            onClick={() => {
              playTapSfx();
              setOtSeverity("nominal");
            }}
          >
            Nominal Telemetry
          </button>
          <button
            type="button"
            className={`pg-btn${otSeverity === "fire" ? " active" : ""}`}
            onClick={() => {
              playStompSfx();
              setOtSeverity("fire");
            }}
          >
            Trigger Fire Alert
          </button>
          <button
            type="button"
            className={`pg-btn${otSeverity === "plc" ? " active" : ""}`}
            onClick={() => {
              playStompSfx();
              setOtSeverity("plc");
            }}
          >
            Simulate PLC Threat
          </button>
        </div>
        <div className="playground-controls">
          {(["Watch Officer", "Chief Engineer", "Audit Log"] as const).map((role) => (
            <button
              key={role}
              type="button"
              className={`pg-btn${escalatedRole === role ? " active" : ""}`}
              onClick={() => {
                playCoinSfx();
                setEscalatedRole(role);
              }}
            >
              View: {role}
            </button>
          ))}
        </div>
        <div className="playground-output">
          <div>
            <small>{escalatedRole} · {current.zone}</small>
            <b>{current.signal}</b>
          </div>
          <div>
            <small>Escalation &amp; Audit</small>
            <b>{current.action}</b>
          </div>
        </div>
      </div>
    );
  }

  if (projectKey === "hellodoc") {
    const allSymptoms = ["Fever", "Fatigue", "Cough", "Migraine", "Shortness of Breath"];
    const toggleSymptom = (s: string) => {
      playTapSfx();
      setSymptoms((curr) =>
        curr.includes(s) ? curr.filter((item) => item !== s) : [...curr, s],
      );
    };
    const urgent = symptoms.includes("Shortness of Breath") || symptoms.length >= 3;
    const specialist = symptoms.includes("Migraine")
      ? "Neurology / General Medicine"
      : symptoms.includes("Cough") || symptoms.includes("Shortness of Breath")
        ? "Pulmonology / Primary Care"
        : "General Physician";

    return (
      <div className="playground-box">
        <div className="playground-head">
          <strong>SVM Clinical Assessment Preview</strong>
          <span>Select symptoms to test how helloDoc routes patients to specialists</span>
        </div>
        <div className="playground-controls">
          {allSymptoms.map((s) => {
            const active = symptoms.includes(s);
            return (
              <button
                key={s}
                type="button"
                className={`pg-btn${active ? " active" : ""}`}
                onClick={() => toggleSymptom(s)}
              >
                {s}
              </button>
            );
          })}
        </div>
        <div className="playground-output">
          <div>
            <small>SVM Specialist Match</small>
            <b>{symptoms.length === 0 ? "Select at least 1 symptom" : specialist}</b>
          </div>
          <div>
            <small>Workflow Queue</small>
            <b>
              {symptoms.length === 0
                ? "Pending intake"
                : urgent
                  ? "Priority Clinician Review + Admin Flag"
                  : "Standard Tele-Consult Booking"}
            </b>
          </div>
        </div>
      </div>
    );
  }

  const students = [
    { name: "Student A (Front Row)", conf: 91, state: "LBPH Clear Match" },
    { name: "Student B (Mid Lab)", conf: 82, state: "Haar Aligned" },
    { name: "Student C (Window Glare)", conf: 68, state: "Low Light · Review" },
  ];
  const markedCount = students.filter((s) => s.conf >= threshold).length;
  return (
    <div className="playground-box">
      <div className="playground-head">
        <strong>LBPH + Haar Recognition Threshold Simulator</strong>
        <span>Adjust the confidence cutoff used in Attendsure</span>
      </div>
      <div className="slider-row">
        <label htmlFor="attendsure-thresh">
          Match Threshold: <b className="tabular">{threshold}%</b>
        </label>
        <input
          id="attendsure-thresh"
          type="range"
          min={55}
          max={95}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
        />
      </div>
      <div className="playground-list">
        {students.map((st) => {
          const pass = st.conf >= threshold;
          return (
            <div key={st.name} className="playground-list-row">
              <span>
                {st.name} <span className="muted-sep">·</span> {st.state}
              </span>
              <span className="tabular">
                {st.conf}% ({pass ? "Marked Present" : "Manual Review"})
              </span>
            </div>
          );
        })}
      </div>
      <p className="pg-summary tabular">
        Verified on CPU: {markedCount} / {students.length} frames
      </p>
    </div>
  );
}
