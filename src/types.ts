export type EventKind = 'noel' | 'nouvel-an';
export type FormatId = 'feed' | 'story';

export type Category =
  | 'Noël'
  | 'Nouvel An'
  | 'Famille'
  | 'Amour'
  | 'Amis'
  | 'Élégant'
  | 'Religieux'
  | 'Minimaliste';

export type DecorId =
  | 'snow'
  | 'flakes'
  | 'stars'
  | 'lights'
  | 'particles'
  | 'branches'
  | 'baubles'
  | 'confetti'
  | 'fireworks'
  | 'bokeh';

export type FrameKind = 'none' | 'fine' | 'double' | 'thick' | 'glow';
export type PhotoShape = 'rect' | 'rounded' | 'arch' | 'circle' | 'oval' | 'heart' | 'octagon';

export interface Palette {
  id: string;
  name: string;
  /** [centre lumineux, ton principal, bords sombres] */
  bg: [string, string, string];
  accent: string;
  accent2: string;
  text: string;
  muted: string;
  branch?: string;
  ornaments?: string[];
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PhotoSlot extends Rect {
  shape: PhotoShape;
  radius?: number;
}

export interface TextRegion {
  x: number;
  maxW: number;
  align: CanvasTextAlign;
  top: number;
  bottom: number;
  valign?: 'top' | 'center' | 'bottom';
  sizes: { title: number; message: number; sender: number; signature: number };
  maxLines?: { title?: number; message?: number };
}

export interface TitleSlot {
  x: number;
  y: number;
  w: number;
  h: number;
  align: CanvasTextAlign;
  size: number;
}

export interface TemplateLayout {
  photo: PhotoSlot;
  text: TextRegion;
  /** Si présent, le titre est dessiné seul dans cette boîte (ex. légende d'un polaroid). */
  titleSlot?: TitleSlot;
}

export interface TextStyle {
  family: string;
  weight: number;
  italic?: boolean;
  color: 'accent' | 'accent2' | 'text' | 'muted';
  upper?: boolean;
  gradient?: boolean;
  spacing?: number;
  lineHeight?: number;
}

export interface TemplateDef {
  id: string;
  name: string;
  subtitle: string;
  event: EventKind;
  categories: Category[];
  palettes: Palette[];
  decors: DecorId[];
  defaultDecors: DecorId[];
  frames: FrameKind[];
  defaultFrame: FrameKind;
  fireworks?: number;
  type: { title: TextStyle; message: TextStyle; sender: TextStyle; signature: TextStyle };
  layout(w: number, h: number): TemplateLayout;
  paintBackground(c: PaintCtx): void;
  /** Ornements du modèle placés derrière la photo. */
  paintBack?(c: PaintCtx): void;
  /** Ornements du modèle placés devant la photo (avant le texte). */
  paintFront?(c: PaintCtx): void;
}

/** Image locale de l'utilisateur (canvas redimensionné ou image). Jamais envoyée sur un serveur. */
export type PhotoSource = CanvasImageSource & { width: number; height: number };

export interface PhotoState {
  source: PhotoSource;
  name: string;
  /** Décalage horizontal/vertical en fraction de la taille du cadre. */
  x: number;
  y: number;
  zoom: number;
}

export interface CardState {
  templateId: string;
  paletteIndex: number;
  format: FormatId;
  title: string;
  message: string;
  sender: string;
  signature: string;
  /** Décalage vertical du bloc de texte, en % de la hauteur (-6 à +6). */
  textOffset: number;
  decors: DecorId[];
  frame: FrameKind;
  photo: PhotoState | null;
}

export interface PaintCtx {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  p: Palette;
  tpl: TemplateDef;
  layout: TemplateLayout;
  state: CardState;
}
