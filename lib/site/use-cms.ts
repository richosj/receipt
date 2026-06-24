"use client";

import { useEffect, useState } from "react";
import {
  CMS_KEYS,
  DEFAULT_GALLERY,
  DEFAULT_HERO_SLIDES,
  DEFAULT_NOTICES,
  DEFAULT_POPUPS,
  getActiveHeroSlides,
  getActivePopups,
  readCms,
  type BoardNotice,
  type CmsHeroSlide,
  type CmsPopup,
  type GalleryItem,
} from "@/lib/site/cms-store";

export function useCmsPopups() {
  const [items, setItems] = useState<CmsPopup[]>(DEFAULT_POPUPS);
  useEffect(() => {
    setItems(getActivePopups());
    const refresh = () => setItems(getActivePopups());
    window.addEventListener("storage", refresh);
    window.addEventListener("myz-cms-update", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("myz-cms-update", refresh);
    };
  }, []);
  return items;
}

export function useCmsHeroSlides() {
  const [slides, setSlides] = useState<CmsHeroSlide[]>(DEFAULT_HERO_SLIDES);
  useEffect(() => {
    setSlides(getActiveHeroSlides());
    const refresh = () => setSlides(getActiveHeroSlides());
    window.addEventListener("storage", refresh);
    window.addEventListener("myz-cms-update", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("myz-cms-update", refresh);
    };
  }, []);
  return slides;
}

export function useCmsNotices() {
  const [items, setItems] = useState<BoardNotice[]>(DEFAULT_NOTICES);
  useEffect(() => {
    const refresh = () => setItems(readCms(CMS_KEYS.notices, DEFAULT_NOTICES).filter((n) => n.published));
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("myz-cms-update", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("myz-cms-update", refresh);
    };
  }, []);
  return items;
}

export function useCmsGallery() {
  const [items, setItems] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  useEffect(() => {
    const refresh = () => setItems(readCms(CMS_KEYS.gallery, DEFAULT_GALLERY).filter((g) => g.published));
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("myz-cms-update", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("myz-cms-update", refresh);
    };
  }, []);
  return items;
}

export function notifyCmsUpdate() {
  window.dispatchEvent(new Event("myz-cms-update"));
}
