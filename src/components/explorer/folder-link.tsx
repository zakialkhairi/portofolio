"use client";

import { type ComponentProps, useSyncExternalStore } from "react";
import { type FolderId, folderFromHash, folderHash } from "@/lib/explorer";

/*
 * The URL hash is the open state of the explorer. That gives a Back button that closes it, a link
 * that opens it from any page, and the same folder again after returning from a case study.
 */

const read = () => folderFromHash(window.location.hash);

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export const useFolder = () => useSyncExternalStore(subscribe, read, () => null);

// Next patches pushState and replaceState, but neither fires an event.
const announce = () => window.dispatchEvent(new HashChangeEvent("hashchange"));

export function openFolder(id: FolderId) {
  // Switching folders replaces the entry, so one Back always leaves the explorer.
  if (read()) window.history.replaceState({ folder: window.history.state?.folder }, "", folderHash(id));
  else window.history.pushState({ folder: true }, "", folderHash(id));
  announce();
}

// history.back() lands later. A second close in between would step back twice and leave the page.
let goingBack = false;

export function closeFolder() {
  if (goingBack || !read()) return;
  // Opened here: step back. Opened by a shared link: there is no entry of ours to go back to.
  if (window.history.state?.folder) {
    goingBack = true;
    window.addEventListener("popstate", () => (goingBack = false), { once: true });
    return window.history.back();
  }
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
  announce();
}

/** Opens a folder of the archive on the home page. */
export function FolderLink({ folder, ...props }: ComponentProps<"a"> & { folder: FolderId }) {
  return (
    <a
      {...props}
      href={folderHash(folder)}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openFolder(folder);
      }}
    />
  );
}
