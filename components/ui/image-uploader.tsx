"use client";

import React, { useCallback, useEffect, useState } from "react";
import { UploadCloud, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { convexClient } from "@/lib/convex";
import { getErrorMessage } from "@/lib/errors";
import { cn } from "@/lib/utils";

// Matches convex/auth.ts generateUploadUrl allowlist (no SVG/GIF/AVIF).
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function isDirectImageUrl(value: string): boolean {
  return (
    value.startsWith("https://") ||
    value.startsWith("http://") ||
    value.startsWith("blob:") ||
    value.startsWith("/")
  );
}

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  maxFiles?: number;
  className?: string;
}

export function ImageUploader({ value = [], onChange, maxFiles = 5, className }: ImageUploaderProps) {
  const { getFreshToken } = useAuth();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    if (value.length + files.length > maxFiles) {
      toast.error(`You can only upload a maximum of ${maxFiles} images.`);
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!ALLOWED_TYPES.has(file.type)) {
        toast.error(`"${file.name}" is not a supported image type. Use JPG, PNG, WebP, or HEIC.`);
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        toast.error(`"${file.name}" exceeds the 5 MB size limit.`);
        return;
      }
    }

    setIsUploading(true);

    try {
      const token = await getFreshToken().catch(() => undefined);
      const uploadedUrls: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith("image/")) continue;

        // 1. Get an upload URL from Convex (auth:generateUploadUrl)
        const postUrl = await convexClient.mutation<string>(
          "auth:generateUploadUrl",
          { contentType: file.type },
          token,
        );

        // 2. Upload the file to Convex storage
        const result = await fetch(postUrl, {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!result.ok) {
          throw new Error(`Upload rejected with status ${result.status}`);
        }

        const { storageId } = (await result.json()) as { storageId?: string };
        if (!storageId) {
          throw new Error("Missing storage ID from upload response.");
        }

        // 3. Resolve to an HTTPS Convex serving URL so venueDraft / admin
        // validators (assertSafeHttpUrl) accept image_gallery entries.
        const resolvedUrl = await convexClient.query<string | null>(
          "auth:resolveStorageUrl",
          { storageId },
          token,
        );
        if (!resolvedUrl) {
          throw new Error("Could not resolve uploaded image URL.");
        }
        uploadedUrls.push(resolvedUrl);
      }

      onChange([...value, ...uploadedUrls]);
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error(getErrorMessage(error, "Failed to upload image. Please try again."));
    } finally {
      setIsUploading(false);
    }
  }, [value, maxFiles, onChange, getFreshToken]);

  const removeImage = (urlToRemove: string) => {
    onChange(value.filter((item) => item !== urlToRemove));
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void handleUpload(e.dataTransfer.files);
    }
  }, [handleUpload]);

  return (
    <div className={cn("space-y-4", className)}>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-colors relative",
          isDragging 
            ? "border-brand-lime bg-brand-lime/5" 
            : "border-border-default hover:border-border-strong hover:bg-surface-hover"
        )}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          multiple
          onChange={(e) => void handleUpload(e.target.files)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          disabled={isUploading || value.length >= maxFiles}
        />

        <div className="flex flex-col items-center text-center space-y-3 pointer-events-none">
          {isUploading ? (
            <>
              <Loader2 className="w-10 h-10 text-brand-text animate-spin" />
              <div className="space-y-1">
                <p className="font-sans font-medium text-text-main">Uploading images...</p>
                <p className="font-sans text-xs text-text-muted">Please wait</p>
              </div>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-brand-lime/10 flex items-center justify-center">
                <UploadCloud className="w-6 h-6 text-brand-text" />
              </div>
              <div className="space-y-1">
                <p className="font-sans font-medium text-text-main">
                  Click or drag images here
                </p>
                <p className="font-sans text-xs text-text-muted">
                  PNG, JPG, WebP or HEIC (max 5 MB, up to {maxFiles} images)
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {value.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {value.map((item) => (
            <ImagePreview key={item} value={item} onRemove={() => removeImage(item)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ImagePreview({ value, onRemove }: { value: string; onRemove: () => void }) {
  const { getFreshToken } = useAuth();
  const direct = isDirectImageUrl(value);
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (direct) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await getFreshToken().catch(() => undefined);
        const resolved = await convexClient.query<string | null>(
          "auth:resolveStorageUrl",
          { storageId: value },
          token,
        );
        if (!cancelled) setResolvedUrl(resolved);
      } catch (error) {
        console.error("Failed to resolve image URL:", error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [value, direct, getFreshToken]);

  const displayUrl = direct ? value : resolvedUrl;

  return (
    <div className="group relative aspect-video rounded-lg overflow-hidden border border-border-default bg-surface flex items-center justify-center">
      {displayUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- preview of a just-uploaded Convex storage URI (or a local blob: URL); next/image cannot optimize blob: and this is not an LCP element.
        <img src={displayUrl} alt="Uploaded venue" className="w-full h-full object-cover" />
      ) : (
        <Loader2 className="w-5 h-5 text-text-muted animate-spin" />
      )}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Remove image"
          className="p-2 bg-error rounded-full text-white hover:bg-error-hover transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
