import { Input, InputProps, InputGroup, InputRightElement, IconButton } from '@chakra-ui/react';
import { useState, useRef, useEffect } from 'react';
import { FaBarcode } from 'react-icons/fa';

interface BarcodeInputProps extends Omit<InputProps, 'onChange' | 'value'> {
  onScan: (barcode: string) => void;
  autoFocus?: boolean;
  clearOnScan?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

/**
 * Barcode Scanner Input Component
 * - Auto-focus özelliği
 * - Enter tuşu ile submit
 * - Scanner uyumlu (keyboard emulation)
 */
export const BarcodeInput: React.FC<BarcodeInputProps> = ({
  onScan,
  autoFocus = true,
  clearOnScan = true,
  placeholder = 'Barkod okuyun veya girin...',
  value: externalValue,
  onChange: externalOnChange,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const value = externalValue !== undefined ? externalValue : internalValue;

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (externalValue === undefined) {
      setInternalValue(newValue);
    }
    if (externalOnChange) {
      externalOnChange(newValue);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      e.preventDefault();
      onScan(value.trim());
      if (clearOnScan && externalValue === undefined) {
        setInternalValue('');
      }
    }
  };

  const handleClear = () => {
    if (externalValue === undefined) {
      setInternalValue('');
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <InputGroup size="xl">
      <Input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        autoComplete="off"
        autoFocus={autoFocus}
        fontSize="xl"
        fontWeight="600"
        letterSpacing="0.05em"
        {...props}
      />
      <InputRightElement width="4.5rem">
        <IconButton
          aria-label="Temizle"
          icon={<FaBarcode />}
          size="sm"
          variant="ghost"
          onClick={handleClear}
        />
      </InputRightElement>
    </InputGroup>
  );
};
