
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { uploadImage } from "@/lib/upload";

export default function UploadForm() {
  const router = useRouter();

  const [files, setFiles] = useState<File[]>([]);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  async function upload() {
    if (!files.length) return;

    setBusy(true);
    setError("");
    setUploaded([]);

    const results: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Uploading ${i + 1} of ${files.length}...`);

        const url = await uploadImage(files[i]);
        results.push(url);
        setUploaded([...results]);
      }

      setProgress("All photographs uploaded successfully.");
    } catch (err: any) {
      setError(err.message || "Upload failed.");
      setProgress("Upload stopped.");
    }

    setBusy(false);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="shell">
      <header className="nav">
        <Link className="brand" href="/">
          YZ PAINTS THINGS
        </Link>

        <div className="actions">
          <Link href="/">View website</Link>
          <button
            className="btn secondary"
            onClick={logout}
          >
            Sign out
          </button>
        </div>
      </header>

      <p className="eyebrow">Your workspace</p>

      <h1 style={{ fontSize: 44 }}>
        Photograph uploader
      </h1>

      <p>
        Upload your painted miniatures to your image storage.
      </p>

      <section className="panel">
        <h2>Select photographs</h2>

        <label className="field">
          Choose images
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(e) => {
              setFiles(Array.from(e.target.files || []));
              setUploaded([]);
              setError("");
              setProgress("");
            }}
          />
        </label>

        <p className="muted">
          JPG, PNG or WebP. Maximum 10 MB per photograph.
        </p>

        {files.length > 0 && (
          <>
            <h3>Selected photographs ({files.length})</h3>

            <ul>
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  {file.name}
                </li>
              ))}
            </ul>

            <button
              className="btn"
              onClick={upload}
              disabled={busy}
            >
              {busy ? "Uploading..." : "Upload photographs"}
            </button>
          </>
        )}

        {progress && <p>{progress}</p>}

        {error && (
          <p style={{ color: "#a33b32" }}>
            {error}
          </p>
        )}
      </section>

      {uploaded.length > 0 && (
        <section className="panel">
          <h2>Uploaded photographs</h2>

          <p className="muted">
            These are your public image URLs.
          </p>

          {uploaded.map((url, index) => (
            <div key={url} className="panel">
              <p>Photograph {index + 1}</p>

              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{ overflowWrap: "anywhere" }}
              >
                {url}
              </a>

              <button
                className="btn secondary"
                style={{ marginTop: 12 }}
                onClick={() => navigator.clipboard.writeText(url)}
              >
                Copy URL
              </button>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
