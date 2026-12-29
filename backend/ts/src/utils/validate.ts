export function isValidInquiry(
  body: unknown
): body is { name: string; email: string; message: string } {
  if (!body || typeof body !== 'object') return false;
  const record = body as Record<string, unknown>;
  return (
    typeof record.name === 'string' &&
    record.name.trim().length > 0 &&
    typeof record.email === 'string' &&
    record.email.includes('@') &&
    typeof record.message === 'string' &&
    record.message.trim().length > 0
  );
}
