'use client';
import { useEffect } from 'react';
export default function SeoHead({ title }) {
  useEffect(() => { if (title) document.title = title; }, [title]);
  return null;
}
