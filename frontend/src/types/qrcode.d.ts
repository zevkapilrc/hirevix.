declare module "qrcode" {
  export function toDataURL(text: string | Buffer, options?: any): Promise<string>;
  export function toString(text: string | Buffer, options?: any): Promise<string>;
  export function toCanvas(canvasElement: HTMLCanvasElement, text: string | Buffer, options?: any): Promise<void>;

  const QRCode: {
    toDataURL: typeof toDataURL;
    toString: typeof toString;
    toCanvas: typeof toCanvas;
  };
  export default QRCode;
}
