declare module 'mammoth' {
    function extractRawText(options: { path: string } | { buffer: Buffer }): Promise<{ value: string, messages: any[] }>;
    export { extractRawText };
}