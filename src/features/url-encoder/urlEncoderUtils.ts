export type UrlActionMode =
  | 'encode-component'
  | 'decode-component'
  | 'encode-uri'
  | 'decode-uri';

export interface UrlProcessResult {
  valid: boolean;
  output: string;
  error?: string;
  inputLength: number;
  outputLength: number;
}

export const SAMPLE_PLAIN_URL =
  'https://tools.shavesmartly.com/search?q=word counter & case converter&lang=en';

export const SAMPLE_ENCODED_URL =
  'https%3A%2F%2Ftools.shavesmartly.com%2Fsearch%3Fq%3Dword%20counter%20%26%20case%20converter%26lang%3Den';

export function processUrl(
  input: string,
  mode: UrlActionMode,
  plusForSpace: boolean,
): UrlProcessResult {
  try {
    let output = '';

    if (mode === 'encode-component') {
      output = encodeURIComponent(input);
      if (plusForSpace) {
        output = output.replace(/%20/g, '+');
      }
    } else if (mode === 'decode-component') {
      const prepared = plusForSpace ? input.replace(/\+/g, '%20') : input;
      output = decodeURIComponent(prepared);
    } else if (mode === 'encode-uri') {
      output = encodeURI(input);
    } else {
      const prepared = plusForSpace ? input.replace(/\+/g, '%20') : input;
      output = decodeURI(prepared);
    }

    return {
      valid: true,
      output,
      inputLength: input.length,
      outputLength: output.length,
    };
  } catch {
    return {
      valid: false,
      output: '',
      error:
        'Invalid percent-encoding found. Check for incomplete or malformed % sequences (like %2 or %ZZ).',
      inputLength: input.length,
      outputLength: 0,
    };
  }
}