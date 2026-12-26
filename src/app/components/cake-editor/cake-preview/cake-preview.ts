import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { CakeRenderingService } from '../../../services/cake-rendering-service';
import { CakeService } from '../../../services/cake-service';
import { SvgRenderer } from './svg-renderer/svg-renderer';
import { Decoration } from '../../../../cakeBaking/api/decoration';
import {
  CakeDecorationRenderElement,
  CakeMaterialColors,
  CakeRenderElement,
} from '../../../models/cake-rendering';

interface Point {
  x: number;
  y: number;
}

interface DecorationTransform extends Point {
  width: number;
  height: number;
  rotation: number;
}

type DecorationInteractionMode = 'move' | 'resize' | 'rotate';

interface DecorationInteraction {
  decoration: Decoration;
  pointerId: number;
  mode: DecorationInteractionMode;
  startPointer: Point;
  initialTransform: DecorationTransform;
  center: Point;
  lastAngle: number;
  startDistance: number;
  rotation: number;
}

@Component({
  imports: [SvgRenderer],
  selector: 'app-cake-preview',
  styleUrl: './cake-preview.css',
  templateUrl: './cake-preview.html',
})
export class CakePreview {
  private _cakeService = inject(CakeService);
  private _cakeRenderingService = inject(CakeRenderingService);
  private _decorationTransforms = signal(new Map<Decoration, DecorationTransform>());
  private _selectedDecoration = signal<Decoration | null>(null);
  private _interaction: DecorationInteraction | null = null;

  scene = computed(() => this._cakeRenderingService.buildScene(this._cakeService.cakeView()));
  selectedDecorationElement = computed<CakeDecorationRenderElement | null>(() => {
    const selectedDecoration = this._selectedDecoration();
    if (!selectedDecoration) return null;

    return (
      this.scene().elements.find(
        (element): element is CakeDecorationRenderElement =>
          element.type === 'decoration' && element.decoration === selectedDecoration,
      ) ?? null
    );
  });

  elementBounds(element: CakeRenderElement): DecorationTransform {
    if (element.type !== 'decoration') return { ...element, rotation: 0 };
    return (
      this._decorationTransforms().get(element.decoration) ?? {
        ...element,
        rotation: 0,
      }
    );
  }

  elementColors(element: CakeRenderElement): CakeMaterialColors | null {
    return element.type === 'decoration' ? null : element.colors;
  }

  elementRotation(element: CakeRenderElement): string | null {
    const { x, y, width, height, rotation } = this.elementBounds(element);
    return rotation === 0 ? null : `rotate(${rotation} ${x + width / 2} ${y + height / 2})`;
  }

  startDecorationDrag(event: PointerEvent, element: CakeRenderElement) {
    if (element.type !== 'decoration') {
      this._selectedDecoration.set(null);
      return;
    }

    this._selectedDecoration.set(element.decoration);
    this.startDecorationInteraction(event, element.decoration, 'move');
  }

  startDecorationTransform(
    event: PointerEvent,
    decoration: Decoration,
    mode: Exclude<DecorationInteractionMode, 'move'>,
  ) {
    this.startDecorationInteraction(event, decoration, mode);
  }

  moveDecoration(event: PointerEvent) {
    const interaction = this._interaction;
    if (!interaction || interaction.pointerId !== event.pointerId) return;

    const pointer = this.toSceneCoordinates(event, event.currentTarget as SVGSVGElement);
    if (!pointer) return;

    const { initialTransform, center, mode } = interaction;
    const deltaX = pointer.x - interaction.startPointer.x;
    const deltaY = pointer.y - interaction.startPointer.y;
    let transform = initialTransform;

    if (mode === 'move') {
      transform = {
        ...initialTransform,
        x: initialTransform.x + deltaX,
        y: initialTransform.y + deltaY,
      };
    } else if (mode === 'resize') {
      const distance = Math.hypot(pointer.x - center.x, pointer.y - center.y);
      const minimumScale = Math.max(16 / initialTransform.width, 16 / initialTransform.height);
      const scale = Math.max(minimumScale, distance / interaction.startDistance);
      const width = initialTransform.width * scale;
      const height = initialTransform.height * scale;
      transform = {
        ...initialTransform,
        x: center.x - width / 2,
        y: center.y - height / 2,
        width,
        height,
      };
    } else {
      const angle = Math.atan2(pointer.y - center.y, pointer.x - center.x);
      let angleDelta = angle - interaction.lastAngle;
      if (angleDelta > Math.PI) angleDelta -= 2 * Math.PI;
      if (angleDelta < -Math.PI) angleDelta += 2 * Math.PI;
      interaction.lastAngle = angle;
      interaction.rotation += (angleDelta * 180) / Math.PI;
      transform = {
        ...initialTransform,
        rotation: interaction.rotation,
      };
    }

    this._decorationTransforms.update((transforms) =>
      new Map(transforms).set(interaction.decoration, transform),
    );
  }

  endDecorationDrag(event: PointerEvent) {
    if (this._interaction?.pointerId === event.pointerId) this._interaction = null;
  }

  @HostListener('document:pointerdown')
  deselectDecorationOnOutsidePointerDown() {
    this._selectedDecoration.set(null);
  }

  private startDecorationInteraction(
    event: PointerEvent,
    decoration: Decoration,
    mode: DecorationInteractionMode,
  ) {
    const svg = (event.currentTarget as SVGGraphicsElement).ownerSVGElement;
    const pointer = svg ? this.toSceneCoordinates(event, svg) : null;
    if (!svg || !pointer) return;

    const initialTransform = this._decorationTransforms().get(decoration);
    const element = this.scene().elements.find(
      (candidate) => candidate.type === 'decoration' && candidate.decoration === decoration,
    );
    if (!element || element.type !== 'decoration') return;

    const transform = initialTransform ?? { ...element, rotation: 0 };
    const center = {
      x: transform.x + transform.width / 2,
      y: transform.y + transform.height / 2,
    };
    this._interaction = {
      decoration,
      pointerId: event.pointerId,
      mode,
      startPointer: pointer,
      initialTransform: transform,
      center,
      lastAngle: Math.atan2(pointer.y - center.y, pointer.x - center.x),
      startDistance: Math.hypot(pointer.x - center.x, pointer.y - center.y),
      rotation: transform.rotation,
    };
    event.preventDefault();
    event.stopPropagation();
    svg.setPointerCapture(event.pointerId);
  }

  private toSceneCoordinates(event: PointerEvent, svg: SVGSVGElement): Point | null {
    const bounds = svg.getBoundingClientRect();
    const { width, height } = this.scene();
    if (bounds.width === 0 || bounds.height === 0) return null;

    return {
      x: ((event.clientX - bounds.left) / bounds.width) * width,
      y: ((event.clientY - bounds.top) / bounds.height) * height,
    };
  }
}
