"use client";

import { useRef } from "react";
import type { PortfolioProject } from "@/lib/projects";

export default function ArchitectureModal({ project }: { project: PortfolioProject }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className="architecture-trigger"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
      >
        System architecture <span aria-hidden="true">↗</span>
      </button>
      <dialog
        className="architecture-dialog"
        ref={dialogRef}
        aria-labelledby={`architecture-title-${project.title.replaceAll(" ", "-")}`}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="architecture-dialog-content">
          <div className="architecture-dialog-head">
            <div>
              <p className="micro-label">SYSTEM ARCHITECTURE</p>
              <h2 id={`architecture-title-${project.title.replaceAll(" ", "-")}`}>{project.title}</h2>
            </div>
            <form method="dialog">
              <button className="dialog-close" aria-label="Close architecture details">×</button>
            </form>
          </div>
          <p className="architecture-description">{project.architecture}</p>
          <div className="architecture-flow" aria-label={`Data flow for ${project.title}`}>
            {project.flow.map((step, index) => (
              <div className="flow-unit" key={step}>
                <div className="flow-step">
                  <span className="flow-index">0{index + 1}</span>
                  <span>{step}</span>
                </div>
                {index < project.flow.length - 1 && <span className="flow-arrow" aria-hidden="true">↓</span>}
              </div>
            ))}
          </div>
          <div className="tradeoff-note">
            <span className="micro-label">ENGINEERING TRADE-OFF</span>
            <p>{project.tradeoff}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
