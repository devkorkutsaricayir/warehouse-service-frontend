import { useEffect, useRef, useCallback } from 'react';

interface UseBarcodeScannerOptions {
  onScan: (barcode: string) => void;
  minLength?: number;
  maxLength?: number;
  timeout?: number;
  enabled?: boolean;
}

/**
 * Barcode scanner hook
 * Keyboard-emulating scanner'lar için tasarlandı
 * Hızlı karakter girişini algılar ve barcode olarak işler
 */
export const useBarcodeScanner = ({
  onScan,
  minLength = 3,
  maxLength = 50,
  timeout = 100,
  enabled = true,
}: UseBarcodeScannerOptions) => {
  const bufferRef = useRef<string>('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Control ve meta tuşlarını ignore et
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      // Enter tuşu - scan tamamlandı
      if (event.key === 'Enter') {
        event.preventDefault();
        const barcode = bufferRef.current.trim();

        if (barcode.length >= minLength && barcode.length <= maxLength) {
          onScan(barcode);
          bufferRef.current = '';
        } else {
          bufferRef.current = '';
        }
        return;
      }

      // Escape tuşu - buffer'ı temizle
      if (event.key === 'Escape') {
        bufferRef.current = '';
        return;
      }

      // Tek karakter ekle
      if (event.key.length === 1) {
        bufferRef.current += event.key;

        // Timeout sıfırla
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        // Timeout sonrası otomatik submit (scanner hızlı giriş yapıyorsa)
        timeoutRef.current = setTimeout(() => {
          const barcode = bufferRef.current.trim();
          if (barcode.length >= minLength && barcode.length <= maxLength) {
            onScan(barcode);
            bufferRef.current = '';
          } else {
            bufferRef.current = '';
          }
        }, timeout);
      }
    },
    [enabled, minLength, maxLength, timeout, onScan]
  );

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [enabled, handleKeyPress]);

  const clearBuffer = useCallback(() => {
    bufferRef.current = '';
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  return { clearBuffer };
};
