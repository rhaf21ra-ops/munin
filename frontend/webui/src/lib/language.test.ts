import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { messages, useLanguage } from './language';

describe('language preference', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    delete document.documentElement.dataset.language;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('defaults to English and applies left-to-right document direction', async () => {
    const { result } = renderHook(() => useLanguage());

    expect(result.current.language).toBe('en');
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
      expect(document.documentElement.dir).toBe('ltr');
    });
  });

  it('loads the saved Arabic preference and applies RTL direction', async () => {
    localStorage.setItem('munin_language', 'ar');

    const { result } = renderHook(() => useLanguage());

    expect(result.current.language).toBe('ar');
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('ar');
      expect(document.documentElement.dir).toBe('rtl');
      expect(document.documentElement.dataset.language).toBe('ar');
    });
  });

  it('synchronizes language changes across mounted consumers', () => {
    const first = renderHook(() => useLanguage());
    const second = renderHook(() => useLanguage());

    act(() => first.result.current.setLanguage('ar'));

    expect(first.result.current.language).toBe('ar');
    expect(second.result.current.language).toBe('ar');
    expect(localStorage.getItem('munin_language')).toBe('ar');
  });

  it('toggles between Arabic and English', () => {
    const { result } = renderHook(() => useLanguage());

    act(() => result.current.toggleLanguage());
    expect(result.current.language).toBe('ar');

    act(() => result.current.toggleLanguage());
    expect(result.current.language).toBe('en');
  });

  it('provides Arabic and English labels for the initial navigation', () => {
    expect(messages.ar.home).toBe('الرئيسية');
    expect(messages.en.home).toBe('Home');
    expect(messages.ar.searchPapers).toBe('البحث في الأوراق العلمية');
    expect(messages.en.searchPapers).toBe('Search papers');
    expect(messages.ar.knowledgeBase).toBe('قاعدة المعرفة');
    expect(messages.en.knowledgeBase).toBe('Knowledge Base');
    expect(messages.ar.researchGroups).toBe('المجموعات البحثية');
    expect(messages.en.researchGroups).toBe('Research Groups');
    expect(messages.ar.downloadPdf).toBe('تحميل PDF');
    expect(messages.en.downloadPdf).toBe('Download PDF');
    expect(messages.ar.settings).toBe('الإعدادات');
    expect(messages.en.settings).toBe('Settings');
    expect(messages.ar.uploadFile).toBe('رفع ملف');
    expect(messages.en.uploadFile).toBe('Upload file');
    expect(messages.ar.deepResearch).toBe('بحث معمّق');
    expect(messages.en.deepResearch).toBe('Deep Research');
  });
});
